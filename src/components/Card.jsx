export default function Card({ title, children, headerAction }) {
    return (
        <div className="card">
            {title && (
                <div className="card-header">
                    <h4>{title}</h4>
                    {headerAction && <div className="card-header-action">{headerAction}</div>}
                </div>
            )}
            <div className="card-body">{children}</div>
        </div>
    );
}
