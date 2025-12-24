package com.example.kmn.models

import kotlinx.serialization.Serializable

@Serializable
enum class Choice {
    rock, paper, scissors
}

@Serializable
enum class GameResult {
    win, lose, draw
}

@Serializable
data class PlayRequest(val choice: Choice)

@Serializable
data class PlayResponse(
    val playerChoice: Choice,
    val computerChoice: Choice,
    val result: GameResult
)
