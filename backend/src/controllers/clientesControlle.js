import clientesModels from "../models/clientes.js";

//Array de funciones
const ClientesController = {};

//Ver datos (Select)
ClientesController.getClientes = async (req, res) => {
  try {
    const Clientes = await clientesModels.find();
    return res.status(200).json(Clientes);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

//Actualizacion de datos (Update)

ClientesController.updateClientes = async (req, res) => {
  try {
    //1- primero solicitamos los datos nuevos
    //que va a ingrsar en los campos
    let {
      name,
      lastName,
      email,
      password,
      phone,
      adress,
      isVerified,
      loginAttemps,
      timeOut,
    } = req.body;

    //Validaciones
    name = name?.trim();
    email = email?.trim();

    //Validaciones de campos requeridos
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Campos Requeridos" });
    }

    const ClientesUpdate = await clientesModels.findByIdAndUpdate(
      req.params.id,
      {
        name,
        lastName,
        email,
        password,
        phone,
        adress,
        isVerified,
        loginAttemps,
        timeOut,
      },
      {new: true},
    );

    //Validacion si es que no encuentra ningun cliente
    if(!ClientesUpdate){
        return res.status(404).json({message:"Cliente no encoontrado"});
    }
    //Y SI LO ENCUENTRA QUE RETORNE CLIENTE ACTUALIZADO
    return res.status(200).json({message:"Cliente actualizado"});

  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

//Eliminacion de datos (Delete)

 ClientesController.deleteClientes = async (req, res) => {
    try {
    const deleteClientes = clientesModels.findByIdAndDelete(req.params.id);

    //Si no se elimina es por que no encontró el id
    if (!deleteClientes) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }
    // Y si lo encuentra que retorne cliente eliminado
    return res.status(200).json({ message: "Cliente eliminado" });

  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
