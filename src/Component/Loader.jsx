

export const Loader = () => {

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
        }}>
            <div className="spinner-grow text-primary" style={{ width: '5rem', height: '5rem' }} role="status">
                <span className="visually-hidden"></span>
            </div>
        </div>
    );

}
