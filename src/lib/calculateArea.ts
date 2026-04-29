export const calculateArea = (medidas: { etiqueta: string; valor: string }[]) => {
    const largo = parseFloat(
        medidas.find((m) => m.etiqueta === "Largo")?.valor || "0",
    );
    const ancho = parseFloat(
        medidas.find((m) => m.etiqueta === "Ancho")?.valor || "0",
    );
    return (largo * ancho).toFixed(2);
};