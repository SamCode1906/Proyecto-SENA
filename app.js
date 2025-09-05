const cursos = [
    {
    id:"1",
    nombre:"Programación en JavaScript",
    descripcion:"Aprende las bases de JS y desarrolla aplicaciones web.",
    duracion:"40 horas"
    },
    {
    id:"2",
    nombre:"Marketing Digital",
    descripcion:"SEO, redes sociales y analítica para negocios.",
    duracion:"60 horas"
    },
    {
    id:"3",
    nombre:"Inglés A1",
    descripcion:"Curso básico de inglés para principiantes.",
    duracion:"80 horas"
    }
    ];
    
    
    const contenedor = document.querySelector(".cursos-container");
    const input = document.getElementById("busqueda");
    const btnBuscar = document.getElementById("btnBuscar");
    
    
    function mostrarCursos(lista){
    contenedor.innerHTML = "";
    if(lista.length === 0){
    contenedor.innerHTML = "<p>No se encontraron cursos</p>";
    return;
    }
    lista.forEach(curso =>{
    const div = document.createElement("div");
    div.className = "curso";
    div.innerHTML = `
    <h3>${curso.nombre}</h3>
    <p>${curso.descripcion}</p>
    <small>Duración: ${curso.duracion}</small>
    <br>
    <button onclick="inscribirse('${curso.nombre}')">Inscribirse</button>
    `;
    contenedor.appendChild(div);
    });
    }
    
    
    function filtrarCursos(){
    const texto = input.value.toLowerCase();
    const filtrados = cursos.filter(c => c.nombre.toLowerCase().includes(texto));
    mostrarCursos(filtrados);
    }
    
    
    function inscribirse(nombre){
    alert(`Te has inscrito en el curso: ${nombre}`);
    }
    
    
    btnBuscar.addEventListener("click", filtrarCursos);
    input.addEventListener("keyup", filtrarCursos);
    
    mostrarCursos(cursos);