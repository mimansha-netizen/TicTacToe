```
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TicTacToe {
    address public playerX;
    address public playerO;
    address public currentPlayer;
    uint8[9] public board; // 0 = empty, 1 = X, 2 = O
    address public winner;
    bool public gameActive;
    
    event GameStarted(address playerX, address playerO);
    event MoveMade(address player, uint8 position);
    event GameEnded(address winner);
    
    // Function 1: Start a new game
    function startGame(address opponent) external {
        require(!gameActive, "Game already in progress");
        require(opponent != msg.sender, "Cannot play against yourself");
        require(opponent != address(0), "Invalid opponent address");
        
        playerX = msg.sender;
        playerO = opponent;
        currentPlayer = playerX;
        gameActive = true;
        winner = address(0);
        
        // Reset board
        for (uint8 i = 0; i < 9; i++) {
            board[i] = 0;
        }
        
        emit GameStarted(playerX, playerO);
    }
    
    // Function 2: Make a move
    function makeMove(uint8 position) external {
        require(gameActive, "No active game");
        require(msg.sender == currentPlayer, "Not your turn");
        require(position < 9, "Invalid position");
        require(board[position] == 0, "Position already taken");
        
        // Mark the board
        board[position] = (msg.sender == playerX) ? 1 : 2;
        emit MoveMade(msg.sender, position);
        
        // Check for winner
        if (checkWinner()) {
            winner = msg.sender;
            gameActive = false;
            emit GameEnded(winner);
            return;
        }
        
        // Check for draw
        if (isBoardFull()) {
            gameActive = false;
            emit GameEnded(address(0)); // address(0) means draw
            return;
        }
        
        // Switch turns
        currentPlayer = (currentPlayer == playerX) ? playerO : playerX;
    }
    
    // Helper function to check for winner
    function checkWinner() private view returns (bool) {
        uint8[3][8] memory winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]              // Diagonals
        ];
        
        for (uint8 i = 0; i < 8; i++) {
            if (board[winPatterns[i][0]] != 0 &&
                board[winPatterns[i][0]] == board[winPatterns[i][1]] &&
                board[winPatterns[i][1]] == board[winPatterns[i][2]]) {
                return true;
            }
        }
        return false;
    }
    
    // Helper function to check if board is full
    function isBoardFull() private view returns (bool) {
        for (uint8 i = 0; i < 9; i++) {
            if (board[i] == 0) return false;
        }
        return true;
    }
    
    // View function to get the full board state
    function getBoard() external view returns (uint8[9] memory) {
        return board;
    }
}
```