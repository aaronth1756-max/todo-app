<?php
include 'db.php';
$id=$_POST['id'];
$sql="DELETE FROM tasks where id=$id";
if($conn->query($sql)===TRUE){
    echo json_encode([
        "success"=>true,
        "message"=>"Task deleted successfully"
    ]);
}
else{
    echo json_encode([
        "success"=>false,
        "message"=>$conn->error
    ]);
}