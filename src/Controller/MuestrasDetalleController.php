<?php

namespace Drupal\muestras_plantas\Controller;

use Drupal\Core\Form\FormBase;
use Drupal\Core\Controller\ControllerBase;
use Drupal\Core\Url;
use Drupal\Core\Routing;
use Drupal\Core\Form\FormStateInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Class MuestrasDetalleController.
 *
 * @package Drupal\muestras_plantas\Controller
 */
class MuestrasDetalleController extends ControllerBase
{

    /**
     * {@inheritdoc}
     */
   
    

    public function getList($name)
    {
        $data = array();
        $response = $data = $result = null;

        if (function_exists('muestras_plantas_reponse')) {
            $response = muestras_plantas_reponse('https://herbario-admin.uazuay.edu.ec/api/muestras/detalle/?muestra_id='.$name, 'GET');
        }


        if ($response) {
            $result = json_decode($response);
            $mue_id = $result->data[0]->mue_id;
            $mue_fecha_determinacion = $result->data[0]->mue_fecha_determinacion;
            $mue_fecha_coleccion = $result->data[0]->mue_fecha_coleccion;
            $mue_numero_coleccion = $result->data[0]->mue_numero_coleccion;
            $colector = $result->data[0]->colector;
            $mue_lugar_especifico = $result->data[0]->mue_lugar_especifico;
            $mue_comun = $result->data[0]->mue_comun;
            $mue_latitud = $result->data[0]->mue_latitud;
            $mue_longitud = $result->data[0]->mue_longitud;
            $mue_estado_registro = $result->data[0]->mue_estado_registro;
            $mue_altitud = $result->data[0]->mue_altitud;
            $mue_observaciones = $result->data[0]->mue_observaciones;
            $gen_nombre = $result->data[0]->gen_nombre;
            $fam_nombre = $result->data[0]->fam_nombre;
            $gru_nombre = $result->data[0]->gru_nombre;
            $esp_nombre = $result->data[0]->esp_nombre;
            $esp_determinador = $result->data[0]->esp_determinador;
            $ame_amenaza = $result->data[0]->ame_amenaza;
            $ubicacion = $result->data[0]->ubicacion;
            $titulo = $result->data[0]->titulo;
            $generoespecie = $result->data[0]->generoespecie;
            $usos = $result->data[0]->usos;
            $mue_fotos[] = explode( ',',$result->data[0]->mue_fotos);
        
           
        }
        //var_dump($result);
        return [
            '#theme' => 'muestra_detalle',
            //'#title' => $this->t(' @muestraid', array('@muestraid' => $name)),
            '#title' => $gen_nombre." ".$esp_nombre." ".$esp_determinador." | ".$mue_comun,
            '#mue_id' => $mue_id,
            '#mue_fecha_determinacion' => $mue_fecha_determinacion,
            '#mue_fecha_coleccion' => $mue_fecha_coleccion,
            '#mue_numero_coleccion' => $mue_numero_coleccion,
            '#colector' => $colector,
            '#mue_lugar_especifico' => $mue_lugar_especifico,
            '#mue_latitud' => $mue_latitud,
            '#mue_longitud' => $mue_longitud,
            '#mue_estado_registro' => $mue_estado_registro,
            '#mue_altitud' => $mue_altitud,
            '#mue_observaciones' => $mue_observaciones,
            '#gen_nombre' => $gen_nombre,
            '#fam_nombre' => $fam_nombre,
            '#gru_nombre' => $gru_nombre,
            '#esp_nombre' => $esp_nombre,
            '#esp_determinador' => $esp_determinador,
            '#ame_amenaza' => $ame_amenaza,
            '#ubicacion' => $ubicacion,
            '#titulo' => $titulo,
            '#generoespecie' => $generoespecie,
            '#gen_nombre' => $gen_nombre,
            '#usos' => $usos,
            '#comun' => $mue_comun,
            '#mue_fotos' => $mue_fotos,

        ];
    }

}
