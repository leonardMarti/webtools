<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Registro Completado</title>
    <style type="text/css">
        body {
            margin: 20px;
            background-color: #C4DF9B;
            font-family: Verdana, Helvetica, sans-serif;
            font-size: 90%;
        }
        h1 {
            color: #005825;
            border-bottom: 1px solid #005825;
        }
        h2 {
            font-size: 1.2em;
            color: #4A0048;
        }
    </style>
</head>
<body>
    <h1>MUCHAS GRACIAS</h1>

    <p>Gracias por entrar al concurso de Tenis Mike&#174; "Chidos mis Tenis". Hemos recibido la siguiente información de tu registro:</p>

    <h2>Acerca de ti:</h2>
    <ul>
        <li><strong>Nombre:</strong> <em><?php echo isset($_POST['name']) ? htmlspecialchars($_POST['name']) : ''; ?></em></li>
        <li><strong>E-mail:</strong> <em><?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?></em></li>
        <li><strong>Teléfono:</strong> <em><?php echo isset($_POST['telephone']) ? htmlspecialchars($_POST['telephone']) : ''; ?></em></li>
    </ul>

    <p><strong>Tu triste historia:</strong> <em><?php echo isset($_POST['story']) ? htmlspecialchars($_POST['story']) : ''; ?></em></p>

    <h2>Tu diseño de Tenis (si ganas)</h2>
    <ul>
        <li><strong>Color:</strong> <em>
        <?php
            $colores = array(
                'Red'    => 'Rojo',
                'Blue'   => 'Azul',
                'Black'  => 'Negro',
                'Silver' => 'Plateado'
            );
            $color = isset($_POST['color']) ? $_POST['color'] : '';
            echo isset($colores[$color]) ? $colores[$color] : htmlspecialchars($color);
        ?>
        </em></li>

        <?php
            $features = isset($_POST['features']) ? $_POST['features'] : array();
            $traducciones = array(
                'Sparkley laces' => 'Cordones brillantes',
                'Metallic logo'  => 'Logo metálico',
                'Light-up heels' => 'Suela luminosa',
                'MP3-enabled'    => 'WiFi integrado'
            );

            if (!empty($features)) {
                foreach ($features as $key => $value) {
                    $texto = isset($traducciones[$value]) ? $traducciones[$value] : $value;
                    echo '<li><strong>Característica ' . ($key + 1) . ':</strong> <em>' . htmlspecialchars($texto) . '</em></li>';
                }
            }
        ?>

        <li><strong>Talla:</strong> <em><?php echo isset($_POST['size']) ? htmlspecialchars($_POST['size']) : ''; ?></em></li>
    </ul>

    <p>
        <a href="http://validator.w3.org/check?uri=referer"><img
          src="http://www.w3.org/Icons/valid-xhtml10" alt="Valid XHTML 1.0 Strict" height="31" width="88" /></a>
    </p>
</body>
</html>