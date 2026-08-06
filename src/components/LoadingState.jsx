function LoadingState(){
    return(
        <div className="app-shell">
            <main className="page">
                <section className="panel" aria-live="polite">
                    <h1>Loading products...</h1>
                    <p>
                        Please wait while we load the latest
                        products.
                    </p>
                </section>
            </main>
        </div>



    );
}

export default LoadingState;