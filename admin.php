<?php
session_start();

$ADMIN_USER = 'admin';
$ADMIN_PASS = 'Maa@1234'; // Change this password before public use.
$dataFile = __DIR__ . '/site-data.json';
$uploadDir = __DIR__ . '/uploads';
if (!is_dir($uploadDir)) @mkdir($uploadDir, 0755, true);

$default = [
  'packages' => [
    ['name'=>'Silver','price'=>'₹19,999','features'=>['Photography','Traditional Video','Basic Album']],
    ['name'=>'Gold','price'=>'₹34,999','features'=>['Photography','Cinematic Video','Premium Album']],
    ['name'=>'Premium','price'=>'₹49,999','features'=>['Photo + Cinematic Video','Premium Album','Pre-Wedding Coverage']]
  ],
  'gallery' => []
];
if (!file_exists($dataFile)) file_put_contents($dataFile, json_encode($default, JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE));
$data = json_decode(@file_get_contents($dataFile), true);
if (!is_array($data)) $data=$default;
$data['packages']=$data['packages']??$default['packages'];
$data['gallery']=$data['gallery']??[];

if (isset($_POST['login'])) {
  if (hash_equals($ADMIN_USER,(string)($_POST['username']??'')) && hash_equals($ADMIN_PASS,(string)($_POST['password']??''))) {
    $_SESSION['admin']=true;
    header('Location: admin.php'); exit;
  }
  $error='Wrong username or password.';
}
if (isset($_GET['logout'])) { session_destroy(); header('Location: admin.php'); exit; }

if (!empty($_SESSION['admin'])) {
  if (isset($_POST['save_packages'])) {
    $names=$_POST['name']??[]; $prices=$_POST['price']??[]; $features=$_POST['features']??[];
    $out=[];
    foreach($names as $i=>$n){
      $n=trim((string)$n);
      if($n==='') continue;
      $fs=preg_split('/\r\n|\r|\n/',(string)($features[$i]??''));
      $fs=array_values(array_filter(array_map('trim',$fs)));
      $out[]=['name'=>$n,'price'=>trim((string)($prices[$i]??'')),'features'=>$fs];
    }
    $data['packages']=$out;
    file_put_contents($dataFile,json_encode($data,JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE),LOCK_EX);
    $msg='Packages saved.';
  }
  if (isset($_POST['delete_photo'])) {
    $idx=(int)$_POST['delete_photo'];
    if(isset($data['gallery'][$idx])){
      $file=basename($data['gallery'][$idx]['file']);
      @unlink($uploadDir.'/'.$file);
      array_splice($data['gallery'],$idx,1);
      file_put_contents($dataFile,json_encode($data,JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE),LOCK_EX);
      $msg='Photo deleted.';
    }
  }
  if (isset($_POST['upload_photo']) && isset($_FILES['photo']) && $_FILES['photo']['error']===UPLOAD_ERR_OK) {
    $f=$_FILES['photo'];
    if($f['size']>10*1024*1024) $error='Maximum photo size is 10MB.';
    else{
      $mime=(new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
      $allowed=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
      if(!isset($allowed[$mime])) $error='Only JPG, PNG and WEBP are allowed.';
      else{
        $name=bin2hex(random_bytes(8)).'.'.$allowed[$mime];
        if(move_uploaded_file($f['tmp_name'],$uploadDir.'/'.$name)){
          $title=trim((string)($_POST['title']??''));
          $data['gallery'][]=['file'=>'uploads/'.$name,'title'=>$title];
          file_put_contents($dataFile,json_encode($data,JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE),LOCK_EX);
          $msg='Photo uploaded.';
        } else $error='Upload failed. Check folder permissions.';
      }
    }
  }
}
?>
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Maa Maheswari Admin</title>
<style>
body{font-family:Arial;background:#101010;color:#fff;margin:0;padding:20px} .wrap{max-width:1000px;margin:auto}
.box{background:#191919;border:1px solid #3b3223;border-radius:12px;padding:20px;margin:16px 0}
input,textarea{width:100%;box-sizing:border-box;background:#111;color:#fff;border:1px solid #4a3d29;border-radius:6px;padding:11px;margin:6px 0 12px}
button,.btn{background:#d9ad55;color:#111;border:0;padding:10px 16px;border-radius:6px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block}
.danger{background:#b33;color:#fff}.row{border:1px solid #332d20;padding:14px;border-radius:8px;margin:12px 0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.grid img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px}
@media(max-width:700px){.grid{grid-template-columns:1fr}.row{padding:10px}}
</style></head><body><div class="wrap">
<?php if(empty($_SESSION['admin'])): ?>
<div class="box"><h1>Admin Login</h1><?php if(!empty($error)) echo '<p>'.htmlspecialchars($error).'</p>';?>
<form method="post"><label>Username</label><input name="username" required><label>Password</label><input type="password" name="password" required><button name="login">Login</button></form></div>
<?php else: ?>
<h1>Maa Maheswari Photography — Admin</h1>
<a class="btn" href="index.html">View Website</a> <a class="btn" href="?logout=1">Logout</a>
<?php if(!empty($msg)) echo '<div class="box">'.htmlspecialchars($msg).'</div>'; if(!empty($error)) echo '<div class="box">'.htmlspecialchars($error).'</div>';?>

<div class="box"><h2>Pricing Packages</h2>
<form method="post" id="pkgForm">
<div id="packages">
<?php foreach($data['packages'] as $i=>$p): ?><div class="row">
<label>Package Name</label><input name="name[]" value="<?=htmlspecialchars($p['name'])?>">
<label>Price</label><input name="price[]" value="<?=htmlspecialchars($p['price'])?>">
<label>Features — one per line</label><textarea name="features[]" rows="4"><?=htmlspecialchars(implode("\n",$p['features']??[]))?></textarea>
</div><?php endforeach; ?>
</div>
<button type="button" onclick="addPackage()">+ Add Package</button>
<button name="save_packages">Save Packages</button>
</form></div>

<div class="box"><h2>Upload Gallery Photo</h2>
<form method="post" enctype="multipart/form-data"><input type="file" name="photo" accept=".jpg,.jpeg,.png,.webp" required>
<input name="title" placeholder="Photo title (optional)"><button name="upload_photo">Upload Photo</button></form>
<p>Maximum 10MB. JPG, PNG, WEBP.</p></div>

<div class="box"><h2>Gallery</h2><div class="grid">
<?php foreach($data['gallery'] as $i=>$g): ?><div><img src="<?=htmlspecialchars($g['file'])?>" alt=""><p><?=htmlspecialchars($g['title']??'')?></p>
<form method="post"><button class="danger" name="delete_photo" value="<?=$i?>" onclick="return confirm('Delete this photo?')">Delete</button></form></div><?php endforeach; ?>
</div></div>

<script>
function addPackage(){
 const r=document.createElement('div'); r.className='row';
 r.innerHTML='<label>Package Name</label><input name="name[]" placeholder="New Package"><label>Price</label><input name="price[]" placeholder="₹..."><label>Features — one per line</label><textarea name="features[]" rows="4" placeholder="Feature 1&#10;Feature 2"></textarea>';
 document.getElementById('packages').appendChild(r);
}
</script>
<?php endif; ?></div></body></html>
