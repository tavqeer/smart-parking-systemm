import { useEffect, useMemo, useState } from "react";
import { addSlot, getSlots, parkVehicle, unparkVehicle } from "./api";

const initialAddForm = {
  slotNo: "",
  isCovered: false,
  isEVCharging: false,
};

const initialParkForm = {
  needsEV: false,
  needsCover: false,
};

const App = () => {
  const [slots, setSlots] = useState([]);
  const [addForm, setAddForm] = useState(initialAddForm);
  const [parkForm, setParkForm] = useState(initialParkForm);
  const [unparkSlotNo, setUnparkSlotNo] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const stats = useMemo(() => {
    const total = slots.length;
    const occupied = slots.filter((slot) => slot.isOccupied).length;
    const available = total - occupied;
    return { total, occupied, available };
  }, [slots]);

  const pushMessage = (text, tone = "info") => {
    setMessages((prev) => {
      const next = [{ id: Date.now() + Math.random(), text, tone }, ...prev];
      return next.slice(0, 6);
    });
  };

  const loadSlots = async () => {
    setLoading(true);
    const response = await getSlots();
    if (response.ok) {
      setSlots(response.data);
    } else {
      pushMessage(response.error, "error");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadSlots();
  }, []);

  const handleAddSlot = async (event) => {
    event.preventDefault();
    const slotNoNumber = Number(addForm.slotNo);

    if (!Number.isInteger(slotNoNumber) || slotNoNumber <= 0) {
      pushMessage("Slot number must be a positive integer", "error");
      return;
    }

    const response = await addSlot({
      slotNo: slotNoNumber,
      isCovered: addForm.isCovered,
      isEVCharging: addForm.isEVCharging,
    });

    if (response.ok) {
      pushMessage(`Slot ${response.data.slotNo} added`, "success");
      setAddForm(initialAddForm);
      loadSlots();
    } else {
      pushMessage(response.error, "error");
    }
  };

  const handlePark = async () => {
    const response = await parkVehicle({
      needsEV: parkForm.needsEV,
      needsCover: parkForm.needsCover,
    });

    if (response.ok) {
      pushMessage(
        `Allocated slot ${response.data.slot.slotNo}`,
        "success"
      );
      loadSlots();
    } else {
      pushMessage(response.error, "error");
    }
  };

  const handleUnpark = async () => {
    const slotNoNumber = Number(unparkSlotNo);

    if (!Number.isInteger(slotNoNumber) || slotNoNumber <= 0) {
      pushMessage("Enter a valid slot number", "error");
      return;
    }

    const response = await unparkVehicle({ slotNo: slotNoNumber });

    if (response.ok) {
      pushMessage(response.data.message, "success");
      setUnparkSlotNo("");
      loadSlots();
    } else {
      pushMessage(response.error, "error");
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Smart Parking Lot System</p>
          <h1>Auto-allocate parking with clear visibility.</h1>
          <p className="subheading">
            Add slots, allocate the nearest match, and release spots instantly.
          </p>
        </div>
        <div className="stats">
          <div>
            <span>Total Slots</span>
            <strong>{stats.total}</strong>
          </div>
          <div>
            <span>Available</span>
            <strong>{stats.available}</strong>
          </div>
          <div>
            <span>Occupied</span>
            <strong>{stats.occupied}</strong>
          </div>
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <h2>Add Slot</h2>
          <form onSubmit={handleAddSlot} className="form">
            <label>
              Slot Number
              <input
                type="number"
                value={addForm.slotNo}
                onChange={(event) =>
                  setAddForm((prev) => ({
                    ...prev,
                    slotNo: event.target.value,
                  }))
                }
                placeholder="e.g. 12"
              />
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={addForm.isCovered}
                onChange={(event) =>
                  setAddForm((prev) => ({
                    ...prev,
                    isCovered: event.target.checked,
                  }))
                }
              />
              Covered Slot
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={addForm.isEVCharging}
                onChange={(event) =>
                  setAddForm((prev) => ({
                    ...prev,
                    isEVCharging: event.target.checked,
                  }))
                }
              />
              EV Charging
            </label>
            <button type="submit" className="button">
              Add Slot
            </button>
          </form>
        </section>

        <section className="panel">
          <h2>Park / Remove</h2>
          <div className="form">
            <div className="stack">
              <h3>Park Vehicle</h3>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={parkForm.needsEV}
                  onChange={(event) =>
                    setParkForm((prev) => ({
                      ...prev,
                      needsEV: event.target.checked,
                    }))
                  }
                />
                Needs EV charging
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={parkForm.needsCover}
                  onChange={(event) =>
                    setParkForm((prev) => ({
                      ...prev,
                      needsCover: event.target.checked,
                    }))
                  }
                />
                Needs covered slot
              </label>
              <button type="button" className="button" onClick={handlePark}>
                Park Vehicle
              </button>
            </div>

            <div className="divider" />

            <div className="stack">
              <h3>Remove Vehicle</h3>
              <label>
                Slot Number
                <input
                  type="number"
                  value={unparkSlotNo}
                  onChange={(event) => setUnparkSlotNo(event.target.value)}
                  placeholder="e.g. 12"
                />
              </label>
              <button type="button" className="button ghost" onClick={handleUnpark}>
                Free Slot
              </button>
            </div>
          </div>
        </section>

        <section className="panel panel-wide">
          <div className="panel-header">
            <h2>Slot Listing</h2>
            <button type="button" className="button ghost" onClick={loadSlots}>
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
          <div className="slots">
            {slots.length === 0 ? (
              <p className="empty">No slots yet. Add your first one.</p>
            ) : (
              slots.map((slot) => (
                <article
                  key={slot._id}
                  className={`slot ${slot.isOccupied ? "occupied" : "free"}`}
                >
                  <div>
                    <h4>Slot {slot.slotNo}</h4>
                    <p>{slot.isOccupied ? "Occupied" : "Available"}</p>
                  </div>
                  <div className="tags">
                    <span>{slot.isCovered ? "Covered" : "Open"}</span>
                    <span>{slot.isEVCharging ? "EV" : "Standard"}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <section className="panel">
          <h2>Output</h2>
          <div className="output">
            {messages.length === 0 ? (
              <p className="empty">System ready. Actions will appear here.</p>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`message ${msg.tone}`}>
                  {msg.text}
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
