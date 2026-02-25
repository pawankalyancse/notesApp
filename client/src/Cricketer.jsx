import CricPlayers from "./CricPlayers";

const Cricketer = ({ name, centuries, bestRank, MOMs }) => {
    const best = bestRank === 1 ? "YES" : "NO"
    return (
        <>
            <div>name: <strong>{name}</strong></div>
            <div>centuries: <strong>{centuries}</strong></div>
            <div>MOMs: <strong>{MOMs}</strong></div>
            <div>BestRank: <strong>{bestRank}</strong></div>
            <div>GreatestBatter : <strong>{best}</strong></div>

            <hr></hr>

            <CricPlayers centuries={centuries} />

        </>
    );
}

export default Cricketer;
