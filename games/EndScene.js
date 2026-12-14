class EndScene extends Scene {
    constructor() {
        super("Black")

        let message = new RectGameObject("EndMessage", [], "UI")

        message.addComponent(new TextLabel(), {
            text: "Thank you for playing!",
            font: "40px PressStart",
            textAlign: "center",
            fillStyle: "White"
        })

        message.transform.useLetterBoxing = true
        message.transform.anchorMin = new Vector2(0.5, 0.5)
        message.transform.anchorMax = new Vector2(0.5, 0.5)
        message.transform.offsetUpperLeft = new Vector2(-1, -1)
        message.transform.offsetLowerRight = new Vector2(1, 1)

        this.instantiate(message)
    }
}