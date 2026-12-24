"""Generate the W'ke Cofán 120 ml bottle, three previews, BLEND and product-only GLB.

Run: blender -b --factory-startup --python scripts/generate_bottle.py
The label artwork uses Pillow from the system Python (python3). All dimensions
and material values below are deliberately centralized for easy adjustment.
"""

import math
import subprocess
import json
import struct
from pathlib import Path

import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output"
RENDERS = ROOT / "renders"
OUT.mkdir(exist_ok=True)
RENDERS.mkdir(exist_ok=True)

P = {
    "segments": 96,
    "body_radius": 0.0315,
    "body_height": 0.119,
    "neck_radius": 0.0128,
    "label_bottom": 0.014,
    "label_top": 0.105,
    "cap_top": 0.195,
    "render_samples": 64,
    "render_resolution": 900,
    "amber_rgba": (0.24, 0.092, 0.021, 1),
    "black_rgba": (0.012, 0.013, 0.011, 1),
    "clear_rgba": (0.96, 0.98, 0.98, 1),
}


def make_label_art(path):
    """Use the photographed mark and lettering without recreating them."""
    reference=ROOT/"assets/reference.webp"
    if not reference.exists():
        reference=ROOT.parent/"assets/images/hero.webp"
    code=r'''
from PIL import Image, ImageEnhance
import sys
source=Image.open(sys.argv[2]).convert("RGB")
w,h=source.size
# Measured on the available 1448 x 1086 photograph.
box=tuple(round(v*f) for v,f in zip((566,397,883,879),(w/1448,h/1086,w/1448,h/1086)))
front=source.crop(box).resize((2020,2048),Image.Resampling.LANCZOS)
front=ImageEnhance.Contrast(front).enhance(1.08)
im=Image.new("RGB",(4096,2048),(234,211,151))
im.paste(front,(1038,0))
im.save(sys.argv[1])
'''
    result=subprocess.run(["python3","-c",code,str(path),str(reference)],capture_output=True,text=True)
    if result.returncode:
        raise RuntimeError("Unable to derive label from photo: "+result.stderr)


def material(name, rgba, roughness, metallic=0, transmission=0, ior=1.48):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = rgba
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = rgba
    bs.inputs["Roughness"].default_value = roughness
    bs.inputs["Metallic"].default_value = metallic
    bs.inputs["Transmission Weight"].default_value = transmission
    bs.inputs["IOR"].default_value = ior
    return mat


def lathe(name, profile, mat, segments=None):
    segments = segments or P["segments"]
    verts = []
    for radius, z in profile:
        for i in range(segments):
            a = 2 * math.pi * i / segments
            verts.append((radius * math.cos(a), radius * math.sin(a), z))
    faces = []
    for j in range(len(profile)-1):
        for i in range(segments):
            n = (i+1) % segments
            faces.append((j*segments+i,j*segments+n,(j+1)*segments+n,(j+1)*segments+i))
    faces.append(tuple(reversed(tuple(range(segments)))))
    faces.append(tuple((len(profile)-1)*segments+i for i in range(segments)))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    for p in obj.data.polygons:
        p.use_smooth = len(p.vertices)==4
    return obj


def hollow_lathe(name, outer, inner, mat):
    """Closed wall section with an actual air cavity and open mouth."""
    profile=outer+list(reversed(inner))
    n=P["segments"]
    verts=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z)
           for r,z in profile for i in range(n)]
    faces=[]
    for j in range(len(profile)):
        k=(j+1)%len(profile)
        for i in range(n):
            q=(i+1)%n
            faces.append((j*n+i,j*n+q,k*n+q,k*n+i))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    ob=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(ob)
    mesh.materials.append(mat)
    for f in mesh.polygons: f.use_smooth=True
    return ob


def cylinder(name, radius, bottom, top, mat, vertices=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=top-bottom,
                                        location=(0,0,(top+bottom)/2))
    ob=bpy.context.object
    ob.name=name
    ob.data.materials.append(mat)
    bevel=ob.modifiers.new("Soft machined edge", "BEVEL")
    bevel.width=0.00045
    bevel.segments=2
    ob.modifiers.new("Weighted normals", "WEIGHTED_NORMAL")
    return ob


def label_mesh(mat):
    n=P["segments"]
    r=P["body_radius"]+0.00025
    z0,z1=P["label_bottom"],P["label_top"]
    verts=[]
    uv=[]
    # Front (-Y) is at the center of the texture.
    for i in range(n+1):
        a=-math.pi/2 + (i/n-0.5)*2*math.pi
        verts.extend([(r*math.cos(a),r*math.sin(a),z0),
                      (r*math.cos(a),r*math.sin(a),z1)])
    faces=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(n)]
    mesh=bpy.data.meshes.new("Label UV mesh")
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    layer=mesh.uv_layers.new(name="Label UV")
    for i,poly in enumerate(mesh.polygons):
        coords=((i/n,0),(i/n,1),((i+1)/n,1),((i+1)/n,0))
        for li,coord in zip(poly.loop_indices,coords):
            layer.data[li].uv=coord
    ob=bpy.data.objects.new("Printed paper wrap",mesh)
    bpy.context.collection.objects.link(ob)
    mesh.materials.append(mat)
    return ob


def build_product():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    amber=material("Amber glass | glTF PBR",P["amber_rgba"],0.055,transmission=1,ior=1.52)
    absorption=amber.node_tree.nodes.new("ShaderNodeVolumeAbsorption")
    absorption.inputs["Color"].default_value=(0.42,0.15,0.018,1)
    absorption.inputs["Density"].default_value=17
    amber.node_tree.links.new(absorption.outputs["Volume"],amber.node_tree.nodes.get("Material Output").inputs["Volume"])
    black=material("Black molded polymer | glTF PBR",P["black_rgba"],0.24)
    cap=material("Clear protective cap | glTF PBR",P["clear_rgba"],0.035,transmission=1,ior=1.47)
    nozzle=material("Nozzle insert",(0.51,0.53,0.49,1),0.33,metallic=0.15)
    ink=material("Ribbed grip highlight",(0.018,0.019,0.018,1),0.27)
    body=hollow_lathe("Amber bottle",
        [(0.0265,0.001),(0.0296,0.001),(0.0313,0.0028),(0.0315,0.005),
         (0.0315,0.113),(0.0309,0.119),(0.0285,0.125),(0.0235,0.131),
         (0.017,0.1355),(0.0129,0.137),(0.0129,0.148)],
        [(0.0255,0.004),(0.0278,0.004),(0.0292,0.006),(0.0292,0.112),
         (0.0286,0.117),(0.0263,0.122),(0.0216,0.128),
         (0.0156,0.1325),(0.0108,0.135),(0.0108,0.148)],amber)
    collar=cylinder("Atomizer threaded collar",0.0138,0.144,0.153,black)
    grip=cylinder("Ribbed atomizer sleeve",0.0182,0.151,0.171,black,vertices=96)
    flutes=[]
    for i in range(48):
        a=2*math.pi*i/48
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0.0182*math.cos(a),0.0182*math.sin(a),0.161))
        ob=bpy.context.object
        ob.name="Grip flute %02d"%i
        ob.dimensions=(0.00042,0.00075,0.016)
        ob.rotation_euler[2]=a
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        ob.data.materials.append(ink)
        flutes.append(ob)
    bpy.ops.object.select_all(action="DESELECT")
    for ob in flutes: ob.select_set(True)
    bpy.context.view_layer.objects.active=flutes[0]
    bpy.ops.object.join()
    flutes[0].name="Atomizer vertical flutes"
    cylinder("Atomizer stem",0.0092,0.169,0.186,black)
    cylinder("Spray head",0.011,0.181,0.190,black)
    # Facing the front camera (-Y).
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=0.0027,location=(0,-0.0108,0.186))
    bpy.context.object.name="Spray nozzle"
    bpy.context.object.data.materials.append(nozzle)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=6,radius=0.00115,location=(0,-0.0132,0.186))
    bpy.context.object.name="Nozzle opening"
    bpy.context.object.data.materials.append(black)
    hollow_lathe("Transparent cap",[(0.0165,0.1708),(0.0172,0.172),
        (0.0172,0.1905),(0.0168,0.1935),(0.0148,0.195),(0.001,0.195)],
        [(0.0153,0.1708),(0.0159,0.172),(0.0159,0.1905),
         (0.0154,0.1922),(0.0138,0.1937),(0.001,0.1937)],cap)
    # The lower rim is visible even when the cap wall is highly transparent.
    lathe("Cap lower lip",[(0.0168,0.171),(0.0173,0.1715),(0.0173,0.1722)],cap)
    image_path=OUT/"label.png"
    make_label_art(image_path)
    image=bpy.data.images.load(str(image_path))
    image.pack()
    label=material("Printed botanical label | glTF PBR",(1,1,1,1),0.72)
    nodes=label.node_tree.nodes
    tex=nodes.new("ShaderNodeTexImage")
    tex.image=image
    tex.interpolation="Linear"
    label.node_tree.links.new(tex.outputs["Color"],nodes.get("Principled BSDF").inputs["Base Color"])
    label_mesh(label)


def render_views():
    product=list(bpy.context.scene.objects)
    floor=material("Studio floor",(0.68,0.655,0.61,1),0.82)
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-0.001))
    bpy.context.object.name="PREVIEW ONLY | floor"
    bpy.context.object.data.materials.append(floor)
    # Procedural equirectangular studio HDRI: broad, soft reflection panels.
    hdri_path=OUT/"studio_environment.png"
    code=r'''
from PIL import Image,ImageDraw,ImageFilter
import sys
w,h=2048,1024
im=Image.new("RGB",(w,h),(66,69,66))
d=ImageDraw.Draw(im)
d.rectangle((0,0,w,500),fill=(122,128,122))
d.rectangle((0,500,w,h),fill=(78,76,71))
d.rounded_rectangle((235,185,495,765),radius=90,fill=(249,248,239))
d.rounded_rectangle((790,145,1060,650),radius=95,fill=(217,222,219))
d.rounded_rectangle((1550,240,1790,725),radius=90,fill=(246,229,205))
im=im.filter(ImageFilter.GaussianBlur(28))
im.save(sys.argv[1])
'''
    subprocess.run(["python3","-c",code,str(hdri_path)],check=True)
    world=bpy.context.scene.world
    world.use_nodes=True
    nodes=world.node_tree.nodes
    env=nodes.new("ShaderNodeTexEnvironment")
    env.image=bpy.data.images.load(str(hdri_path))
    env.image.pack()
    bg=nodes.get("Background")
    bg.inputs["Strength"].default_value=0.65
    world.node_tree.links.new(env.outputs["Color"],bg.inputs["Color"])
    def area(name,loc,power,size):
        data=bpy.data.lights.new(name,"AREA")
        data.energy=power
        data.shape="DISK"
        data.size=size
        obj=bpy.data.objects.new(name,data)
        bpy.context.collection.objects.link(obj)
        obj.location=loc
        obj.rotation_euler=(Vector((0,0,0.1))-obj.location).to_track_quat("-Z","Y").to_euler()
    area("PREVIEW ONLY | softbox",(-0.12,-0.12,0.29),0.8,0.18)
    area("PREVIEW ONLY | rim",(0.11,0.08,0.28),1.0,0.13)
    camera_data=bpy.data.cameras.new("Preview camera")
    camera=bpy.data.objects.new("PREVIEW ONLY | camera",camera_data)
    bpy.context.collection.objects.link(camera)
    bpy.context.scene.camera=camera
    camera_data.type="ORTHO"
    camera_data.ortho_scale=0.255
    scene=bpy.context.scene
    scene.render.engine="CYCLES"
    scene.cycles.samples=P["render_samples"]
    scene.cycles.use_denoising=True
    scene.cycles.max_bounces=12
    scene.cycles.transmission_bounces=10
    scene.render.resolution_x=P["render_resolution"]
    scene.render.resolution_y=P["render_resolution"]
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format="PNG"
    scene.view_settings.view_transform="AgX"
    for name,position in (("front",(0,-0.52,0.12)),
                          ("side",(0.52,0,0.12)),
                          ("perspective",(0.37,-0.48,0.26))):
        camera.location=position
        camera.rotation_euler=(Vector((0,0,0.098))-camera.location).to_track_quat("-Z","Y").to_euler()
        scene.render.filepath=str(RENDERS/(name+".png"))
        bpy.ops.render.render(write_still=True)
    # Keep the editable studio in the .blend, but export only product objects.
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"bottle.blend"))
    bpy.ops.object.select_all(action="DESELECT")
    for ob in product: ob.select_set(True)
    bpy.context.view_layer.objects.active=product[0]
    bpy.ops.export_scene.gltf(filepath=str(OUT/"bottle.glb"),export_format="GLB",
        use_selection=True,export_apply=True,export_image_format="AUTO")
    add_gltf_volume(OUT/"bottle.glb")


def add_gltf_volume(path):
    """Add physical amber attenuation missing from Blender's glTF exporter."""
    data=path.read_bytes()
    json_len,json_type=struct.unpack_from("<I4s",data,12)
    document=json.loads(data[20:20+json_len])
    document.setdefault("extensionsUsed",[]).append("KHR_materials_volume")
    for mat in document["materials"]:
        if mat["name"].startswith("Amber glass"):
            mat.setdefault("extensions",{})["KHR_materials_volume"]={
                "thicknessFactor":0.0023,
                "attenuationDistance":0.025,
                "attenuationColor":[0.42,0.15,0.018],
            }
    encoded=json.dumps(document,separators=(",",":")).encode("utf8")
    encoded+=b" "*((-len(encoded))%4)
    remaining=data[20+json_len:]
    total=12+8+len(encoded)+len(remaining)
    path.write_bytes(struct.pack("<4sII",b"glTF",2,total)+
                     struct.pack("<I4s",len(encoded),json_type)+encoded+remaining)


build_product()
render_views()
