import { render, screen } from "@testing-library/react"
import { describe, expect } from "vitest"
import FormUsuario from "../components/FormUsuario"
import userEvent from "@testing-library/user-event"

describe('FormUsuario componente', () => {

    let button;
    let textField;
    let heading2;
    
        beforeEach(() => {
            render(<FormUsuario />);
            button = screen.getByRole('button', { name: 'Submit' });
            textField = screen.getByRole('textbox');
            heading2 = screen.getByRole('heading', { level: 2 });
        })
    
    it ('El botón renderiza correctamente', () => {
        expect(button).toBeInTheDocument()
    })

    it ('el textfield renderiza correctamente', () => {
        expect(textField).toBeInTheDocument()
    })

    it ('comprobar que se renderiza la cabecera de nivel 2', () => {
        expect(heading2).toBeInTheDocument();
    })

    it ('comprobar que al enviar el formulario se borra el campo de texto', async () => {
        const user = userEvent.setup()
        await user.clear(textField)  // Nos aseguramos de que el campo está vacío
        await user.type(textField, 'Héctor')    // Simulamos que escribe su nombre
        await user.click(button)
        expect(textField).toHaveValue('')   // Tiene que estar vacio si funciona bien
    })
})