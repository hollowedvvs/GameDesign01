//easier to debug
class LevelIndicatorGameObject extends RectGameObject {
    constructor(levelName) {
        super("LevelIndicator", ["LevelIndicator"], "UI")

        this.addComponent(new TextLabel(), {text: levelName,textAlign: "right", font: "40px PressStart"})

        this.transform.useLetterBoxing = true
        this.transform.anchorMin = new Vector2(1, 0)
        this.transform.anchorMax = new Vector2(1, 0)
        this.transform.offsetUpperLeft = new Vector2(-21, 29)
        this.transform.offsetLowerRight = new Vector2(-19, 31)
        TransformHelpers.scaleUI(this.transform)
    }
}