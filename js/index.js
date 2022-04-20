

new Vue({
  delimiters: ['{/', '/}'],
  el: '#app',
  data: {
    name: 'Vue.js',
    title:'Buscador de especímenes',
    muestras: [],
    search:'' ,
    paginate: ['plantas'],
  },
  methods: {
    async getMuestras() {
      try {  
        const response = await fetch('https://herbario-admin.uazuay.edu.ec/api/muestras');  
        var respuesta= await response.json();
        data=respuesta.data;
        //console.log(data[0]);
        this.muestras = data;
        //console.log(this.muestras);
      } catch (error) {
        console.error(error);
      }
    },
    splitJoin(theText){
        return (theText|| "").split(',');
    },
  },
  computed: {
    searchResult() {
      if (this.search) {
        return this.muestras.filter((item, index) => {
          return this.search
            .toLowerCase()
            .split(" ")
            .every((v) => item.titulo.toLowerCase().includes(v)
                        || item.generoespecie.toLowerCase().includes(v)
                        || item.fam_nombre.toLowerCase().includes(v));
        });
      } else {
        //var vacio = [];
        //return vacio;
        return this.muestras;
      }
    },
  },

  mounted() {
    this.getMuestras();
  },
  
})

