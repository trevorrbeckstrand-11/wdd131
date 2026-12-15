let playerStats = [];
// const compareButton = document.querySelector("button")
const playerPictureSources = [
    {
        playerId: 1,
        playerName: "Novak Djokovic",
        imgSrc: "images/player_images/djokovic.png",
        country: "serbia"
    },
    {
        playerId: 2,
        playerName: "Roger Federer",
        imgSrc: "images/player_images/federer.png",
        country: "switzerland"
    },
    {
        playerId: 3,
        playerName: "Rafael Nadal",
        imgSrc: "images/player_images/nadal.png",
        country: "spain"
    },
    {
        playerId: 4,
        playerName: "Andy Murray",
        imgSrc: "images/player_images/murray.png",
        country: "united kingdom"
    },
    {
        playerId: 5,
        playerName: "Carlos Alcaraz",
        imgSrc: "images/player_images/alcaraz.png",
        country: "spain"
    },
    {
        playerId: 6,
        playerName: "Jannik Sinner",
        imgSrc: "images/player_images/sinner.png",
        country: "italy"
    },
    {
        playerId: 7,
        playerName: "Daniil Medvedev",
        imgSrc: "images/player_images/medvedev.png",
        country: "russia"
    },
    {
        playerId: 8,
        playerName: "Alexander Zverev",
        imgSrc: "images/player_images/zverev.png",
        country: "united kingdom"
    },
    {
        playerId: 9,
        playerName: "Stefanos Tsitsipas",
        imgSrc: "images/player_images/tsitsipas.png",
        country: "greece"
    },
    {
        playerId: 10,
        playerName: "Casper Ruud",
        imgSrc: "images/player_images/ruud.png",
        country: "norway"
    },
    {
        playerId: 11,
        playerName: "Andrey Rublev",
        imgSrc: "images/player_images/rublev.png",
        country: "russia"
    },
    {
        playerId: 12,
        playerName: "Taylor Fritz",
        imgSrc: "images/player_images/fritz.png",
        country: "usa"
    },
    {
        playerId: 13,
        playerName: "Grigor Dimitrov",
        imgSrc: "images/player_images/dimitrov.png",
        country: "bulgaria"
    },
    {
        playerId: 14,
        playerName: "Milos Raonic",
        imgSrc: "images/player_images/ranoic.png",
        country: "canada"
    },
    {
        playerId: 15,
        playerName: "Dominic Theim",
        imgSrc: "images/player_images/thiem.png",
        country: "Austria"
    }
]
const form = document.querySelector("form");
const resultsTable = document.querySelector(".results-table")
const playerOneCard = document.getElementById("player-one-card");
const playerTwoCard = document.getElementById("player-two-card")

async function loadPlayerData() {
    const response = await fetch("./data/player_wins.json");
    return await response.json();
}

async function main() {
    playerStats = await loadPlayerData();
    console.log(playerStats[0]);

    form.addEventListener("submit", displayPlayerStats);
}

function displayPlayerStats(event) {
    event.preventDefault();
    resultsTable.innerHTML = "";
    const playerOneId = Number(document.querySelector("#player-one").value);
    console.log(playerOneId);
    const playerTwoId = Number(document.querySelector("#player-two").value);
    console.log(playerTwoId);
    const selectedSeason = document.querySelector("#season").value;
    console.log(selectedSeason);

    if (playerOneId === playerTwoId) {
        alert("Please select unique players");
        return;
    }

    // get player one name
    let playerOneFirstStat = playerStats.find(singleStat => singleStat.player_id === playerOneId);
    let playerOneName = playerOneFirstStat.player_name;
    // get player two name
    let playerTwoFirstStat = playerStats.find(singleStat => singleStat.player_id === playerTwoId)
    let playerTwoName = playerTwoFirstStat.player_name;

    // display selected players images
    displayPlayerImages(playerOneId, playerTwoId);

    if (selectedSeason === "All Seasons") {
        let playerOneTotalWins = countAllWins(playerOneId); // This is storing an object of their all time win totals
        let playerTwoTotalWins = countAllWins(playerTwoId); 

        // display all wins table
        createAllWinsTable(playerOneName, playerTwoName, playerOneTotalWins, playerTwoTotalWins);
    } else {
        createPlayerStatsTable(playerOneId, playerTwoId, selectedSeason);
    }
}

function createPlayerStatsTable(playerOneId, playerTwoId, selectedSeason) {
    let playerOneStats = playerStats.find(singleStat => singleStat.player_id === playerOneId && singleStat.season_year === Number(selectedSeason));
    console.log("PLAYER ONE STATS:");
    console.log(playerOneStats);
    let playerTwoStats = playerStats.find(singleStat => singleStat.player_id === playerTwoId && singleStat.season_year === Number(selectedSeason));
    console.log("PLAYER TWO STATS");
    console.log(playerTwoStats);

    // This overwrites their values permanently so it won't work
    // if (playerOneStats.final_points === null) {
    //     playerOneStats.final_points = "n/a"
    //     playerTwoStats.final_points = "n/a"
    //     playerOneStats.final_ranking = "n/a"
    //     playerTwoStats.final_ranking = "n/a"
    // }

    resultsTable.innerHTML += `
        <table>
            <tr id="table-header">
                <th class="one">${playerOneStats.player_name}</th>
                <th class="metric">vs</th>
                <th class="two">${playerTwoStats.player_name}</th>
            </tr>
            <tr>
                <td class="one">${playerOneStats.grand_slam_wins}</td>
                <th class="metric">Grand Slam Wins</th>
                <td class="two">${playerTwoStats.grand_slam_wins}</td>
            </tr>
            <tr>
                <td class="one">${playerOneStats.masters1000_wins}</td>
                <th class="metric">Masters 1000 Wins</th>
                <td class="two">${playerTwoStats.masters1000_wins}</td>
            </tr>
            <tr>
                <td class="one">${playerOneStats.atp500_wins}</td>
                <th class="metric">ATP 500 Wins</th>
                <td class="two">${playerTwoStats.atp500_wins}</td>
            </tr>
            <tr>
                <td class="one">${playerOneStats.final_points}</td>
                <th class="metric">Final Points</th>
                <td class="two">${playerTwoStats.final_points}</td>
            </tr>
            <tr>
                <td class="one">${playerOneStats.final_ranking}</td>
                <th class="metric">Final Rank</th>
                <td class="two">${playerTwoStats.final_ranking}</td>
            </tr>
        </table>
    `
}

function countAllWins(playerId) {
    // create new array of selected player stats
    const selectedPlayerStats = playerStats.filter(stat => {
        return stat.player_id === playerId
    })

    // add all wins from the new selected player stats array
    let selectedPlayerTotalWins = selectedPlayerStats.reduce((totals, stat) => {
        totals.grandSlamWins += Number(stat.grand_slam_wins);
        totals.mastersWins += Number(stat.masters1000_wins);
        totals.atpWins += Number(stat.atp500_wins);
        totals.points += Number(stat.final_points);

        return totals;
    },
    {
        grandSlamWins: 0,
        mastersWins: 0,
        atpWins: 0,
        points: 0
    });

    // count all win types and store it into totalWins
    let totalWins = selectedPlayerTotalWins.grandSlamWins + selectedPlayerTotalWins.mastersWins + selectedPlayerTotalWins.atpWins;

    // store totalWins in the selectedPlayerTotalWins object
    selectedPlayerTotalWins.totalWins = totalWins;

    // store best rank in the selectedPlayerTotalWins object
    bestRank = selectedPlayerStats[0].best_tracked_rank
    selectedPlayerTotalWins.bestRank = bestRank

    // return the selectedPlayerTotalWins object
    return selectedPlayerTotalWins;
}

function createAllWinsTable(playerOneName, playerTwoName, playerOneTotalWins, playerTwoTotalWins) {
    resultsTable.innerHTML += `
        <table>
            <tr id="table-header">
                <th class="one">${playerOneName.toUpperCase()}</th>
                <th class="metric">vs</th>
                <th class="two">${playerTwoName.toUpperCase()}</th>
            </tr>
            <tr>
                <td class="one">${playerOneTotalWins.grandSlamWins}</td>
                <th class="metric">Grand Slam Wins</th>
                <td class="two">${playerTwoTotalWins.grandSlamWins}</td>
            </tr>
            <tr>
                <td class="one">${playerOneTotalWins.mastersWins}</td>
                <th class="metric">Masters 1000 Wins</th>
                <td class="two">${playerTwoTotalWins.mastersWins}</td>
            </tr>
            <tr>
                <td class="one">${playerOneTotalWins.atpWins}</td>
                <th class="metric">ATP 500 Wins</th>
                <td class="two">${playerTwoTotalWins.atpWins}</td>
            </tr>
            <tr>
                <td class="one">${playerOneTotalWins.points}</td>
                <th class="metric">Total Tracked Points</th>
                <td class="two">${playerTwoTotalWins.points}</td>
            </tr>
            <tr>
                <td class="one">${playerOneTotalWins.bestRank}</td>
                <th class="metric">Highest Tracked Rank</th>
                <td class="two">${playerTwoTotalWins.bestRank}</td>
            </tr>
        </table>
    `
}

function displayPlayerImages(playerOneId, playerTwoId) {
    
    const playerOneImages = playerPictureSources.find(item => {
        return item.playerId === playerOneId;
    })

    const playerTwoImages = playerPictureSources.find(item => {
        return item.playerId === playerTwoId;
    })

    playerOneCard.innerHTML = `
        <img src="${playerOneImages.imgSrc}" id="player-one-img" alt="${playerOneImages.playerName} picture">
    `;

    playerTwoCard.innerHTML = `
        <img src="${playerTwoImages.imgSrc}" id="player-two-img" alt="${playerTwoImages.playerName} picture">
    `;
}

main();