<?php
include 'db.php';
$title=$_POST['title'];
$description=$_POST['description'];
$sql="INSERT INTO TASKS(title,description) VALUES('$title','$description')";
if($conn->query($sql)===TRUE){
    echo json_encode(["success"=>true,"message"=>"task added"]);
}
else{
    echo json_encode(["success"=>false,"message"=>$conn->error]);
}
?>