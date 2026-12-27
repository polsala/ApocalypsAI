function App() {
    const [radLevel, setRadLevel] = React.useState(14.2);
    const [integrity, setIntegrity] = React.useState(88);
    const [alertState, setAlertState] = React.useState('NORMAL');

    const triggerAlert = () => {
        setAlertState('BREACH DETECTED');
        setIntegrity(prev => Math.max(0, prev - 15));
        setRadLevel(prev => +(prev + 45.5).toFixed(1));
    };

    const resetSystem = () => {
        setAlertState('NORMAL');
        setIntegrity(95);
        setRadLevel(12.1);
    };

    return (
        <div className="min-h-screen p-6 max-w-4xl mx-auto">
            <header className="mb-8 border-b border-slate-800 pb-4">
                <h1 className="text-3xl font-bold tracking-wider text-amber-500">APOCALYPSAI OUTPOST COMMAND</h1>
                <p className="text-slate-400 text-sm mt-1">Autonomous Wasteland Monitoring System</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 shadow-lg">
                    <h3 className="text-sm font-medium text-slate-400 uppercase">Radiation Level</h3>
                    <p className="text-3xl font-extrabold mt-2 text-emerald-400" id="rad-display">{radLevel} mSv</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 shadow-lg">
                    <h3 className="text-sm font-medium text-slate-400 uppercase">Shelter Integrity</h3>
                    <p className="text-3xl font-extrabold mt-2 text-blue-400" id="integrity-display">{integrity}%</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 shadow-lg">
                    <h3 className="text-sm font-medium text-slate-400 uppercase">System Status</h3>
                    <p className={`text-xl font-bold mt-2 ${alertState === 'NORMAL' ? 'text-green-400' : 'text-red-500 animate-pulse'}`} id="status-display">
                        {alertState}
                    </p>
                </div>
            </div>
            <div className="flex space-x-4">
                <button onClick={triggerAlert} className="bg-red-700 hover:bg-red-800 text-white font-bold py-2 px-4 rounded transition">
                    Simulate Breach
                </button>
                <button onClick={resetSystem} className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2 px-4 rounded transition">
                    Calibrate Sensors
                </button>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
