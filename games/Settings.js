 //Settings.js
class Settings {
    //named layers in draw order
    static layers = ["background", "projectiles", "default", "Enemies", "Player", "UI"]
    static aspectRatio = 3/2
    static cameraWidthInWorldSpace = 810
    static collisionLayers = [["default", "foreground"], ["foreground","background"]]
}