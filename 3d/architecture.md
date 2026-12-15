# Guardianes del Tiempo — MVC migration

V1.8.0: index is the HTML view, views/game.css contains presentation styles, core/Game.js orchestrates the existing game, models/WorldCollision.js contains collision rules, controllers/JoystickController.js normalizes input. Remaining shared game state and rendering are still in Game.js; migrate incrementally into character models, views, combat and save systems. Preserve stage URLs and save keys. No gameplay changes intended.
