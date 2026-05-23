<?php
include 'db.php';
$sql="SELECT * from tasks";
$result=$conn->query($sql);
$tasks=[];
while($row=$result->fetch_assoc()){
    $tasks[]=$row;
}
echo json_encode($tasks);
?>