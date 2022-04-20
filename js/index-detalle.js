/***
 * @file
 * Contains JS functions 
 */
 var num_azuay ='';

(function($,Drupal,drupalSettings){
  'use strict';
  Drupal.behaviors.jsDrupalupTest ={
    attach:function(context,settings){
        //console.log(drupalSettings.vue2.title);
        num_azuay= drupalSettings.vue2.title;
    }
  } 
})(jQuery, Drupal,drupalSettings);


new Vue({
  delimiters: ['{/', '/}'],
  el: '#app',
  data: {
    name: 'Vue.js',
    title:'Búsqueda avanzada',
    muestras: [],
  },
  // define methods under the `methods` object
  methods: {
    async getMuestras() {
      try {
        console.log(drupalSettings.vue2.title);
        const response = await fetch('https://172.16.1.151/servicios/herbario/web/api/muestras');  
        var respuesta= await response.json();
        data=respuesta.data;       
        this.muestras = data[0];
        //console.log(this.muestras);
      } catch (error) {
        console.error(error);
      }
    },
    splitJoin(theText){
        return theText.split(',');
      }

  },

  mounted() {
    this.getMuestras();
  },
  
})

