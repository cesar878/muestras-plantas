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
    }
  }
})
