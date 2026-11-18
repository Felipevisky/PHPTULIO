<?php
    $num1 = 6;
    $num2 = 7;
    $num3 = 8;


    $media = ($num1 + $num2 + $num3) / 3;

    $soma = $num1 + $num2;
    $multi = $num1 * $num2;
    $sub = $num1 - $num2;
    $div = $num1 / $num2;
?>


<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<title>calculos</title>
</head>
<body>
    <?php
        echo "<p>" . $soma . "</p>";
        echo "<p>" . $multi . "</p>";
        echo "<p>" . $sub . "</p>";
        echo "<p>" . $div . "</p>";


        if ($media >= 7){
            echo "Você passou!!";
        } else {
            echo "reprovado!!";
        }
    ?>
</body>
</html>
