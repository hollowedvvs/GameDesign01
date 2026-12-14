//copied from points game object to save time
class healthGameObject extends RectGameObject {
    constructor() {
        super("HealthGameObject", ["Health"], "UI")

        this.addComponent(new TextLabel(), {
            text: "Health: 4",
            font: "40px PressStart"
        })

        this.addComponent(new healthUIController())

        this.transform.useLetterBoxing = true
        this.transform.anchorMin = new Vector2(0, 0)
        this.transform.anchorMax = new Vector2(0, 0)
        this.transform.offsetUpperLeft = new Vector2(19, 79)
        this.transform.offsetLowerRight = new Vector2(21, 81)
        TransformHelpers.scaleUI(this.transform)
    }
}