//redundant but may be useful later in development
class UIButton extends RectGameObject{
    constructor(){
        super("UIButton", [], "UI")
        this.addComponent(new Polygon(), {fillStyle: "Green", points: Assets.square, alpha: 0})

        this.transform.useLetterBoxing = true
    }
}