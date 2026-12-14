class TutorialLevel extends GenericLevel {
    constructor() {
        //generic level handles player, star, points, and shared setup
        super()

        //all grounds should extend to bottom most floor
        //starting ground
        this.instantiate(new GroundGameObject(320, 180), new Vector2(60, 480))

        //single jump platform
        this.instantiate(new GroundGameObject(120, 255), new Vector2(280, 405))

        //double jump platform
        this.instantiate(new GroundGameObject(110, 500), new Vector2(535, 160))

        //dash platform
        this.instantiate(new GroundGameObject(400, 60), new Vector2(790, 160))

        //combat area ground
        this.instantiate(new GroundGameObject(2100, 60), new Vector2(1950, 600))

        //leafy chamber walls
        this.instantiate(new GroundGameObject(40, 150), new Vector2(1250, 510))
        this.instantiate(new GroundGameObject(40, 150), new Vector2(1800, 510))

        //fire chamber walls
        this.instantiate(new GroundGameObject(40, 150), new Vector2(2050, 510))
        this.instantiate(new GroundGameObject(60, 150), new Vector2(2670, 510))

        //leafy tutorial enemy
        let leafy = this.instantiate(new LeafyGameObject(), new Vector2(1550, 580))
        leafy.settings.detectionRange = 250

        //fire tutorial enemy
        let fire = this.instantiate(new FireEnemyGameObject(), new Vector2(2400, 580))
        fire.settings.detectionRange = 250

        //exit door
        this.instantiate(new ExitDoorGameObject(EndScene), new Vector2(2890, 600))

        this.instantiate(new TutorialTextGameObject("EXIT"), new Vector2(2890, 455))


        //TEXT
        //movement
        this.instantiate(new TutorialTextGameObject("A / D - Move"), new Vector2(70, 340))

        //single jump
        this.instantiate(new TutorialTextGameObject("W - Jump"), new Vector2(280, 280))

        //double jump
        this.instantiate(new TutorialTextGameObject("Press W again to double jump"), new Vector2(360, 220))

        //dash
        this.instantiate(new TutorialTextGameObject("SHIFT - Dash"), new Vector2(750, 45))

        //drop
        this.instantiate(new TutorialTextGameObject("Hold S to fall faster"), new Vector2(1080, 240))

        //before Leafy
        this.instantiate(new TutorialTextGameObject("Hold E to absorb enemies"), new Vector2(1100, 420))
        this.instantiate(new TutorialTextGameObject("Absorbing restores health"), new Vector2(1100, 445))

        //after Leafy
        this.instantiate(new TutorialTextGameObject("SPACE - Attack"), new Vector2(1925, 400))
        this.instantiate(new TutorialTextGameObject("W / S to aim vertically"), new Vector2(1925, 425))

        //before Flame
        this.instantiate(new TutorialTextGameObject("Absorb Flame for a different attack"), new Vector2(2300, 300))

        //enemy names
        this.instantiate(new TutorialTextGameObject("Leafy"), new Vector2(1550, 510))
        this.instantiate(new TutorialTextGameObject("Flame"), new Vector2(2400, 510))

    }
}