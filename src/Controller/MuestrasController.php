<?php

namespace Drupal\muestras_plantas\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\Core\Url;
use Drupal\Core\Routing;
use Drupal\Core\Form\FormStateInterface;

/**
 * Returns responses for Muestras plantas routes.
 */
class MuestrasController extends ControllerBase {

  public function listMuestras() {

    return [
      '#theme' => 'muestra', // Twig template
      '#title' => $this->t('Búsqueda avanzada'),
    ];
  
  }
}
