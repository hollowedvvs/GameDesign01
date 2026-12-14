class ScreenTextGameObject extends RectGameObject {
    constructor(text, size, y, color = "white") {
        super("ScreenText", [], "UI")

        this.addComponent(new TextLabel(), {
            text: text,
            font: size + "px PressStart",
            textAlign: "center",
            fillStyle: color
        })

        this.transform.useLetterBoxing = true
        this.transform.anchorMin = new Vector2(0.5, 0.5)
        this.transform.anchorMax = new Vector2(0.5, 0.5)
        this.transform.offsetUpperLeft = new Vector2(-1, y - 1)
        this.transform.offsetLowerRight = new Vector2(1, y + 1)
        TransformHelpers.scaleUI(this.transform)
    }
}