class PlayerGameObject extends PhysicsGameObject {
    constructor() {
        super("Player", ["Player"], "Player")
        //health manager
        this.addComponent(new Health(), { health: 4 })

        //physical collision
        let collider = this.getComponent(Collider)
        collider.width = 60
        collider.height = 60
        collider.offsetX = 10
        collider.offsetY = -15

        //combat hitbox
        this.addComponent(new PolygonHitbox(), {
            points: [new Vector2(10, -80), new Vector2(60, -30), new Vector2(10, 20), new Vector2(-40, -30)]
        })

        //player controls
        this.addComponent(new UpdateComponent())
        this.addComponent(new PlayerPowerController())
        this.addComponent(new PlayerAbsorbController())
    }
}
