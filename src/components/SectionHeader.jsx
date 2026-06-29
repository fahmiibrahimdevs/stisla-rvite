export default function SectionHeader({ title, breadcrumb = [] }) {
    return (
        <div className="section-header">
            <h1>{title}</h1>
            {breadcrumb.length > 0 && (
                <div className="section-header-breadcrumb">
                    {breadcrumb.map((item, idx) => (
                        <div key={idx} className={`breadcrumb-item${item.active ? " active" : ""}`}>
                            {item.href && !item.active ? <a href={item.href}>{item.label}</a> : item.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
