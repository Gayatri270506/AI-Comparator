function HistoryPanel({ history, close, loadHistory }) {

    return (

        <div className="fixed top-0 right-0 h-screen w-96 bg-slate-900 border-l border-white/10 shadow-2xl z-50 p-6 overflow-y-auto">

            <button
                onClick={close}
                className="absolute top-4 right-4 text-xl"
            >
                ✖
            </button>

            <h2 className="text-2xl font-bold mb-6">
                Chat History
            </h2>

            {history.length === 0 ? (

                <p>No chats yet.</p>

            ) : (

                history.map((item, index) => (

                  <div
    key={index}
    onClick={() => {
        loadHistory(item);
        close();
    }}
    className="mb-4 rounded-xl bg-white/5 p-4 cursor-pointer hover:bg-white/10 transition"
>

    <p className="font-semibold">
        {item.prompt}
    </p>

    <p className="text-xs text-gray-400 mt-2">
        {item.time}
    </p>

</div>

                ))

            )}

        </div>

    );

}

export default HistoryPanel;