        console.log("Nuevo alumno");
        console.log("Buscar alumno");
        console.log("Editar datos de alumno")
        console.log("Eliminar alumno");


console.log("Sistema EBAC de Registro de Alumnos");
        
        var registro = [  //Este apartado es donde se guardan los datos del registro, separandolos con su debida variable.
        {nombre: "Mauricio Macias", edad: "23", zonaResidencia: "EdoMex", nombrePrograma: "Front End", email: "mauricio.ml1337@gmail.com", numeroTelefonico: "5614752250"},
        {nombre: "Maria Hubert", edad: "34", zonaResidencia: "CDMX", nombrePrograma: "Back End", email: "maria@ebac.mx", numeroTelefonico: "5599871100"},
        {nombre: "Juan Lopez", edad: "28", zonaResidencia: "GDL", nombrePrograma: "Data Science", email:"juanlopez@ebac.mx", numeroTelefonico: "5523347511"},
        {nombre: "Alejandra Ramirez", edad:"32", zonaResidencia: "MTY", nombrePrograma: "Marketing Digital", email:"alejandraramirez@ebac.mx", numeroTelefonico:"5632559563"},
        {nombre:"Carlos Rodriguez", edad:"29", zonaResidencia: "CDMX", nombrePrograma: "Diseño UX/UI", email:"carlosrodriguez@ebac.mx", numeroTelefonico:"5572018108"},
]

        function agregarAlumno(){  //Como el nombre lo indica, añade la funcion de agregar alumno tomando los datos necesarios
        
        var nombre = prompt("Ingresa el nombre del nuevo alumno");              //Este es un listado definiendo todas las variables que se ocupan hasta el momento
        var zonaResidencia = prompt("Ingresa la zona de residencia del alumno");
        var edad = prompt("Ingresa la edad del alumno");
        var nombrePrograma = prompt("Ingresa el programa que desea estudiar");
        var email = prompt("Ingresa el correo electronico del alumno");
        var numeroTelefonico = prompt("Ingresa el numero de telefono del alumno")

        var nuevoAlumno = {nombre: nombre, edad: edad, zonaResidencia: zonaResidencia, nombrePrograma: nombrePrograma, email: email, numeroTelefonico: numeroTelefonico};
                //Indica como variable lo que es la informacion necesaria para registrar un nuevo alumno
        
        
        registro.push(nuevoAlumno); //Llama a la variable anterior para capturar y almacenar los datos del alumno nuevo, aunque de momento solo se mantienen hasta que se recargue la pagina

}

        function consultarRegistro(){  //Esto añade la funcion de consultar el registro de alumnos
                for(var i = 0; i < registro.length; i++){  //Esto es una instruccion que dice que se repetiran las instrucciones posteriores hasta que pase por todas las lineas del registro, las cuales lee como un indice
                console.log("Nombre:" + registro[i].nombre);
                console.log("Edad:" + registro[i].edad);
                console.log("Zona de residencia:" + registro[i].zonaResidencia);
                console.log("Nombre del programa:" + registro[i].nombrePrograma);
                console.log("Email:" + registro[i].email);
                console.log("Número telefonico:" + registro[i].numeroTelefonico);
        }
}





        function eliminarRegistro(){
          var nombreAeliminar = prompt("Ingresa el nombre del alumno a eliminar");

          registro = registro.filter(alumno => alumno.nombre !== nombreAeliminar);
}


do{   //Esta es una indicacion de que lo que sigue a continuacion se debe repetir mientras se cumpla un parametro especifico

        var opcion = prompt("Seleccione una opción; \n1. Agregar registro; \n2. Consultar registro de alumnos; \n3. Editar registro; \n4. Eliminar registro; \n5. Salir");            //Esto determina como variable cada una de las opciones que debe mostrar la pagina

        if (opcion === "1"){ //Esto da la indicacion de mostrar una ventana para continuar el proceso segun la opcion que se haya elegido, incluyendo si se elige salir del programa o si se elige una opcion invalida
        agregarAlumno();
        } else if(opcion === "2"){
        consultarRegistro();
        } else if(opcion === "3"){
        alert("Editar registro");
        } else if(opcion === "4"){
        eliminarRegistro();
        } else if("Salida"){
        break;
        } else{
        alert("Opción invalida, por favor selecciona otra");
}


        var continuar = prompt("¿Deseas hacer otra accion? (S/N)");
}

        while(continuar === "s");  //En este caso, lo anterior se repetira siempre y cuando el usuario conteste que si desea hacer otra accion
