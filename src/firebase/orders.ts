import { db } from "../firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

// 🔹 Tipo de producto dentro del pedido
export type Producto = {
  name: string
  price: number
  qty: number
  img?: string
}

// 🔹 Tipo del pedido
export type Pedido = {
  nombreCliente: string
  telefono: string
  direccion: string
  productos: Producto[]
  total: number
}

// 🔹 Función para guardar en Firebase
export const crearPedido = async (pedido: Pedido): Promise<string> => {
  const docRef = await addDoc(collection(db, "pedidos"), {
    ...pedido,
    fecha: serverTimestamp(),
    estado: "pendiente",
  })

  return docRef.id
}