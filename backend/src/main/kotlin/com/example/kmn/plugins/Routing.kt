package com.example.kmn.plugins

import com.example.kmn.models.*
import io.ktor.server.application.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun Application.configureRouting() {
    routing {
        get("/") {
            call.respondText("KMN Backend is running!")
        }

        post("/play") {
            val request = call.receive<PlayRequest>()
            val computerChoice = Choice.entries.toTypedArray().random()
            
            val result = when {
                request.choice == computerChoice -> GameResult.draw
                (request.choice == Choice.rock && computerChoice == Choice.scissors) ||
                (request.choice == Choice.scissors && computerChoice == Choice.paper) ||
                (request.choice == Choice.paper && computerChoice == Choice.rock) -> GameResult.win
                else -> GameResult.lose
            }

            call.respond(PlayResponse(request.choice, computerChoice, result))
        }
    }
}
