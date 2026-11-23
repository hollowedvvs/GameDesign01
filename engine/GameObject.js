class GameObject {
    //components attached to this gameobject
    components = []

    //marks the gameobject to be removed by the scene
    markForDestroy = false

    name

    tags = []
    layer = "default"

    //transform is always the first component
    get transform() {
        return (this.components[0])
    }

    constructor(name, tags = [], layer = "default") {
        this.addComponent(new Transform())
        this.name = name
        this.tags = tags
        this.layer = layer
    }

    //adds a component and applies any given settings to it
    addComponent(component, parameters) {
        Object.assign(component, parameters)
        this.components.push(component)
        component.gameObject = this
    }

    //calls a function on every component that has it
    broadcastMessage(message, args = []) {
        for (const component of this.components) {
            component[message]?.(...args)
        }
    }

    //starts components once
    start() {
        for (const component of this.components.filter(c => !c.didStart)) {
            // @ts-expect-error
            component.start?.()
            component.didStart = true
        }
    }

    //updates every component that has an update
    update() {
        for (const component of this.components) {
            component.update?.()
        }
    }

    //draws the object using its world transform
    draw(ctx) {
        ctx.save()

        if (this.transform instanceof RectTransform) {
            if (!this.transform.useLetterBoxing) {
                const width = Engine.canvas.width
                const height = Engine.canvas.height

                const upperLeft = new Vector2(
                    width * this.transform.anchorMin.x + this.transform.offsetUpperLeft.x,
                    height * this.transform.anchorMin.y + this.transform.offsetUpperLeft.y)
                const lowerRight = new Vector2(
                    width * this.transform.anchorMax.x + this.transform.offsetLowerRight.x,
                    height * this.transform.anchorMax.y + this.transform.offsetLowerRight.y)

                this.transform.position = new Vector2(
                    (upperLeft.x + lowerRight.x) / 2,
                    (upperLeft.y + lowerRight.y) / 2)

                this.transform.scale = new Vector2(
                    (lowerRight.x - upperLeft.x) / 2,
                    (lowerRight.y - upperLeft.y) / 2)
            }
            else {
                const width = Engine.canvas.width - Engine.letterBoxingWidth
                const height = Engine.canvas.height - Engine.letterBoxingHeight

                const upperLeft = new Vector2(
                    width * this.transform.anchorMin.x + this.transform.offsetUpperLeft.x,
                    height * this.transform.anchorMin.y + this.transform.offsetUpperLeft.y)
                const lowerRight = new Vector2(
                    width * this.transform.anchorMax.x + this.transform.offsetLowerRight.x,
                    height * this.transform.anchorMax.y + this.transform.offsetLowerRight.y)

                this.transform.position = new Vector2(
                    Engine.letterBoxingWidth / 2 + (upperLeft.x + lowerRight.x) / 2,
                    Engine.letterBoxingHeight / 2 + (upperLeft.y + lowerRight.y) / 2)

                this.transform.scale = new Vector2(
                    (lowerRight.x - upperLeft.x) / 2,
                    (lowerRight.y - upperLeft.y) / 2)
            }
        }

        ctx.setTransform(ctx.getTransform().multiply(this.transform.getWorldMatrix()))

        for (const component of this.components) {
            component.draw?.(ctx)
        }

        ctx.restore()
    }

    //marks this object for destruction
    destroy() {
        this.markForDestroy = true
    }

    //gets the first component matching a class
    getComponent(type) {
        return (this.components.find(c => c instanceof type))
    }

    //finds the first gameobject with a matching name
    static find(name) {
        return SceneManager.currentScene.gameObjects.find(go => go.name == name)
    }

    //finds every gameobject with a matching tag
    static findGameObjectsWithTag(tag) {
        return SceneManager.currentScene.gameObjects.filter(go => go.tags.includes(tag))
    }

    //finds every gameobject with a component of the given type
    static findGameObjectsByType(type) {
        return SceneManager.currentScene.gameObjects.filter(go => go.components.find(c => c instanceof type))
    }
}
