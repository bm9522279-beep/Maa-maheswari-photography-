<?php
session_start();
$dir=__DIR__.'/uploads'; if(!is_dir($dir)) mkdir($dir,0755,true);
$data=__DIR__.'/gallery.json'; if(!file_exists($data)) file_put_contents($data,'[]');
$user='admin'; $passHash=password_hash('Maa@1234', PASSWORD_DEFAULT);
if(isset($_GET['logout'])){session_destroy();header('Location: admin.php');exit;}
if(isset($_POST['login'])){ if($_POST['username']===$user && password_verify($_POST['password'],$passHash)){$_SESSION['admin']=1;header('Location: admin.php');exit;} $err='Wrong username or password';}
if(empty($_SESSION['admin'])){
?><!doctype html><meta name="viewport" content="width=device-width"><title>Admin Login</title>
<style>body{font-family:Arial;background:#111;color:#fff;display:grid;place-items:center;height:100vh}form{background:#222;padding:28px;border-radius:14px;width:min(360px,85%)}input,button{width:100%;padding:13px;margin:8px 0;box-sizing:border-box;border-radius:8px;border:0}button{background:#d6a84f;color:#111;font-weight:bold}.err{color:#f88}</style>
<form method=post><h2>Maa Maheswari Admin</h2><?php if(isset($err))echo "<p class=err>$err</p>";?><input name=username placeholder="Username" required><input type=password name=password placeholder="Password" required><button name=login>Login</button></form><?php exit;}
$items=json_decode(file_get_contents($data),true)?:[];
if(isset($_POST['upload']) && isset($_FILES['photo'])){
$f=$_FILES['photo']; $allowed=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
$mime=mime_content_type($f['tmp_name']);
if(isset($allowed[$mime]) && $f['error']===0 && $f['size']<=10*1024*1024){
$name=bin2hex(random_bytes(8)).'.'.$allowed[$mime]; move_uploaded_file($f['tmp_name'],$dir.'/'.$name);
$items[]=['file'=>'uploads/'.$name,'title'=>trim($_POST['title']??'Photo')?:'Photo','time'=>time()];
file_put_contents($data,json_encode($items,JSON_PRETTY_PRINT));
$msg='Photo uploaded successfully.';
}else $msg='Only JPG, PNG, WEBP up to 10MB are allowed.';
}
if(isset($_POST['delete'])){
$i=(int)$_POST['i']; if(isset($items[$i])){ $path=__DIR__.'/'.$items[$i]['file']; if(is_file($path))unlink($path); array_splice($items,$i,1);file_put_contents($data,json_encode($items,JSON_PRETTY_PRINT));$msg='Photo deleted.';}
}
?><!doctype html><meta name=viewport content="width=device-width"><title>Gallery Admin</title>
<style>body{font-family:Arial;background:#f5f5f5;margin:0;color:#222}.top{background:#111;color:#fff;padding:18px;display:flex;justify-content:space-between}.wrap{max-width:900px;margin:20px auto;padding:15px}form{background:#fff;padding:18px;border-radius:12px;margin-bottom:20px}input,button{padding:11px;margin:5px;border-radius:7px;border:1px solid #ccc}button{background:#111;color:#fff}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:15px}.card{background:#fff;padding:10px;border-radius:10px}.card img{width:100%;height:180px;object-fit:cover;border-radius:8px}</style>
<div class=top><b>Maa Maheswari Photography</b><a href="?logout=1" style="color:#fff">Logout</a></div><div class=wrap>
<h2>Upload Photo</h2><?php if(isset($msg))echo "<p><b>".htmlspecialchars($msg)."</b></p>";?>
<form method=post enctype=multipart/form-data><input type=file name=photo accept="image/*" required><input name=title placeholder="Photo title"><button name=upload>Upload</button></form>
<h2>Gallery</h2><div class=grid><?php foreach($items as $i=>$x):?><div class=card><img src="<?=htmlspecialchars($x['file'])?>"><p><?=htmlspecialchars($x['title'])?></p><form method=post><input type=hidden name=i value="<?=$i?>"><button name=delete onclick="return confirm('Delete this photo?')">Delete</button></form></div><?php endforeach;?></div></div>