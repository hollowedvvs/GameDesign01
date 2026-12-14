//used the anchor system
class PointsGameObject extends RectGameObject {
    constructor() {
        super("PointsGameObject", ["Points"], "UI")

        this.addComponent(new TextLabel(), {
            text: "0 points",
            font: "40px PressStart"
        })

        this.addComponent(new PointsController())

        this.transform.useLetterBoxing = true
        this.transform.anchorMin = new Vector2(0, 0)
        this.transform.anchorMax = new Vector2(0, 0)
        this.transform.offsetUpperLeft = new Vector2(19, 29)
        this.transform.offsetLowerRight = new Vector2(21, 31)
        TransformHelpers.scaleUI(this.transform)
    }
}