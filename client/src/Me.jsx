
const Me = ({ name, age, role, CTC, company }) => {
    let voting_status = age >= 18 ? "YES" : "NO"
    return (
        <>
            <div>Name: <b>{name}</b></div>
            <div>Age: <b>{age}</b></div>
            <div>Eligible for voting: <b>{voting_status}</b></div>
            <div>Role: <b>{role}</b></div>
            <div>CTC: <b>{CTC} LPA</b></div>
            <div>Company: <b>{company}</b></div>
        </>
    );
}

export default Me;