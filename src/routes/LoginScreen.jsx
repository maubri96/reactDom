import React, { useContext } from 'react'
import { useForm } from '../hooks/useForm'
import { UsuarioContext } from '../context/UsuarioContext'

export const LoginScreen = () => {

    const initialForm = {
        nombre: ' ',
        tecnologia: ' ',
        email: ' ',
        redes: ' '
    }

    const { formState, nombre, tecnologia, email, redes, onInputChange } = useForm(initialForm)
    const { setUsuario } = useContext( UsuarioContext )

    const onSubmit = (e) =>{
        e.preventDefault()
        setUsuario(formState)
        console.log(formState)
    }

    return (
        <>
            <form className='container' onSubmit={onSubmit}>
            <div className="form-floating mb-3">
                <input
                    type="text"
                    className="form-control"
                    name="nombre"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={onInputChange}
                />
                <label htmlFor="nombre">Nombre</label>
            </div>

            <div className="form-floating mb-3">
                <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="email"
                    value={email}
                    onChange={onInputChange}
                />
                <label htmlFor="email">Correo</label>
            </div>

            <div className="form-floating mb-3">
                <input 
                type="text" 
                className="form-control" 
                name="tecnologia" 
                placeholder="tecnologia"
                value={tecnologia}
                onChange={onInputChange}
                />
                <label htmlFor="tecnologia">Tecnologia</label>
            </div>

            <div className="form-floating mb-3">
                <input 
                type="text" 
                className="form-control" 
                name="redes" 
                placeholder="redes"
                value={redes}
                onChange={onInputChange}
                />
                <label htmlFor="redes">Redes</label>
            </div>
            <button type="submit" className="btn btn-primary">Registrar Usuario</button>
            </form>
        </>
    )
}
