export function Main2(params) {
  return (
    <>
      <div className="card">
        <img src={params.img} alt="" />
        <p style={{ textAlign: "center", color: params.color }}>
          {params.name}
        </p>
      </div>
    </>
  );
}
