import { useMemo, useState } from "react";
import type { CableDiameter, Mount, FittingKind, Bom } from "@railforge/domain";
import { computeBom, railingConfigSchema } from "@railforge/domain"

import "./App.css";

function App() {

  const [cableDiameter, setCableDiameter] = useState<CableDiameter>("3/16");
  const [mount, setMount] = useState<Mount>("surface");
  const [fittingKind, setFittingKind] = useState<FittingKind>("swageless");
  const [lengthFt, setLengthFt] = useState(20);
  const [posts, setPosts] = useState(4);
  const [serverBom, setServerBom]= useState< Bom| null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const bom = useMemo(() => {
    const parsed = railingConfigSchema.safeParse({
      lengthFt, posts, cableDiameter, mount, fittingKind
    })
    return parsed.success ? computeBom(parsed.data) : null

  }, [lengthFt, posts, cableDiameter, mount, fittingKind])


async function getQuote(){
  setLoading(true)
  setError(null)
  try{
    const res= await fetch("http://localhost:3001/quote",{
      method: "POST",
      headers:{"content-Type":"application/json"},
      body: JSON.stringify({lengthFt,posts,cableDiameter,mount,fittingKind})
    })
    if(!res.ok){
      throw new Error(`Server returned ${res.status}`);

    }
    const data: Bom =await res.json();
    setServerBom(data)


  }catch(e){
    setError(e instanceof Error ? e.message : "Request failed")

  } finally{
    setLoading(false)
  }
}

  return (
    <>
      <main>
        <div>
          {/* <h1>Configure your railing</h1> */}
          <form>
            <label>
              Length (ft)
              <input
                type="number"
                value={lengthFt}
                onChange={(e) => setLengthFt(Number(e.target.value))}
              />
            </label>
            <label>
              Posts
              <input
                type="number"
                value={posts}
                onChange={(e) => setPosts(Number(e.target.value))}
              />
            </label>
            <label>
              Cable
              <select
                value={cableDiameter}
                onChange={(e) =>
                  setCableDiameter(e.target.value as CableDiameter)
                }
              >
                <option value="1/8">1/8"</option>
                <option value="3/16">3/16"</option>
                <option value="1/4">1/4"</option>
              </select>
            </label>
            <label>
              Mount
              <select
                value={mount}
                onChange={(e) => setMount(e.target.value as Mount)}
              >
                <option value="surface">surface</option>
                <option value="fascia">fascia</option>
              </select>
            </label>
            <label>
              Fitting
              <select
                value={fittingKind}
                onChange={(e) => setFittingKind(e.target.value as FittingKind)}
              >
                <option value="swage">swage</option>
                <option value="swageless">swageless</option>
                <option value="turnbuckle">turnbuckle</option>
              </select>
            </label>
          </form>
          <button type="button" onClick={getQuote} disabled={loading}>
            {loading ? "Getting Quote" : "Get Official Quote"}
          </button>
          {error && <p> Error : {error}</p>}
          {serverBom && <p>Server-verified total: ${serverBom.totalUsd.toFixed(2)}</p>}
        </div>
        <div>
          {bom ? (
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Unit</th>
                  <th>Line total</th>
                </tr>
              </thead>
              <tbody>
                {bom.lines.map((l) => (
                  <tr key={l.label}>
                    <td>{l.label}</td>
                    <td>{l.qty}</td>
                    <td>${l.unitPriceUsd.toFixed(2)}</td>
                    <td>${l.lineTotalUsd.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3}>Subtotal</td>
                  <td>${bom.subTotalUsd.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan={3}>Tax</td>
                  <td>${bom.taxUsd.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan={3}><strong>Total</strong></td>
                  <td><strong>${bom.totalUsd.toFixed(2)}</strong></td>
                </tr>
              </tfoot>
            </table>
          ) : (
            <p>Enter valid values (length &gt; 0, at least 2 posts).</p>
          )}
        </div>
      </main>
    </>
  );
}

export default App;
