// Route B pages run in a sandbox, without access to the parent document or browser storage.
// Bridge v2 keeps the v1 handshake and messages (ready, open, back, save) and adds negotiation:
// the child declares bridgeVersion and capabilities; the parent answers with its own capabilities.
window.Cosmic = Object.freeze({
  mount(render, options = {}) {
    function connect(event) {
      if (event.source !== parent || event.data !== "cosmic-business-v1" || !event.ports[0]) return
      window.removeEventListener("message", connect)
      const port = event.ports[0]
      let rejected
      const refuse = (names) => {
        const message = document.createElement("p")
        message.setAttribute("role", "alert")
        message.textContent = "当前工作台不支持：" + names.join("、")
        document.body.replaceChildren(message)
      }
      port.onmessage = ({ data }) => {
        if (data.type === "save-rejected") return rejected?.(data.errors)
        const missing = (options.requires || []).filter((name) => !(data.capabilities || []).includes(name))
        if (missing.length) return refuse(missing)
        const api = {
          ...data,
          row: data.rows[data.index],
          back: () => port.postMessage({ type: "back", version: data.version }),
          open: (index) => {
            if (data.indices && index !== undefined && !Number.isInteger(data.indices[index])) return
            port.postMessage({ type: "open", index: data.indices ? data.indices[index] : index, version: data.version })
          },
          save: (row) => port.postMessage({ type: "save", row, version: data.version }),
          // Workflow actions: the parent validates the record and applies the transition; reason is required when api.actions[].reason.
          runAction: (id, reason, row) => port.postMessage({ type: "action", id, reason, row: row ?? {}, version: data.version }),
          setDirty: (dirty) => port.postMessage({ type: "dirty", dirty: !!dirty }),
          onSaveRejected: (handler) => {
            rejected = handler
          },
        }
        render(api)
      }
      port.postMessage({ type: "ready", bridgeVersion: 2, capabilities: ["fields", "save-rejected", "dirty"] })
    }
    window.addEventListener("message", connect)
  },
})
