<?php
include 'db.php';
$id=$_POST['id'];
$sql="UPDATE tasks SET status='completed' where id=$id";
if($conn->query($sql)===TRUE){
    echo json_encode([
        "success"=>true,
        "message"=>"Task marked as completed"
    ]);
}
else{
    echo json_encode([
        "success"=>false,
        "message"=>$conn->error
    ]);
}
?>