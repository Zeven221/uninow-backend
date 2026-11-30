export const notFoundHandler = (req, res) => {
    res.status(404).json({
        message: "Маршрут за такою адресою не знайдений чи був видалений."
    })
}