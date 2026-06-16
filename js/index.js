new Vue({
  delimiters: ['{/', '/}'],
  el: '#app',
  data: {
    name: 'Vue.js',
    title:'Buscador de especímenes',
    muestras: null,
    nombre:'' ,
  },
  methods: {
    async buscarMuestra(){
      await axios
        .get('https://herbario-admin.uazuay.edu.ec/api/muestras?query=' + this.nombre)
        .then(response => {
          this.muestras = response.data.data;
        })
        .catch((error) => {
          this.muestras = error.message;
          console.log(error);
        })
    },
    splitJoin(theText){
      return (theText|| "").split(',');
    },
    muestraSlug(muestra){
      let name = '';
      if (!muestra.gen_nombre || muestra.gen_nombre.includes('NA')) {
        name = muestra.fam_nombre || '';
      } else {
        name = muestra.gen_nombre;
        if (muestra.esp_nombre && !muestra.esp_nombre.includes('NA')) {
          name += ' ' + muestra.esp_nombre;
        }
      }
      const slug = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'muestra';
      return slug + '-' + muestra.mue_id;
    }
  }
})
