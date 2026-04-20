"""
SAP Blueprint Viewer — NovaBridge Technologies Pvt. Ltd.
Flask web application for KIIT SAP Industry Elective Capstone 2026
"""

import json
import os
from flask import Flask, render_template, jsonify

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")


def load_json(filename):
    with open(os.path.join(DATA_DIR, filename), encoding="utf-8") as f:
        return json.load(f)


# ── Data loaders ─────────────────────────────────────────────────────────────
def get_org():
    return load_json("org_structure.json")

def get_spro():
    return load_json("spro_steps.json")

def get_kpi():
    return load_json("kpi_data.json")


# ── Routes ────────────────────────────────────────────────────────────────────

@app.route("/")
def index():
    kpi   = get_kpi()
    org   = get_org()
    spro  = get_spro()
    total_steps = len(spro["fi"]) + len(spro["mm"]) + len(spro["sd"])
    return render_template("index.html",
                           kpi=kpi,
                           org=org,
                           total_steps=total_steps)


@app.route("/org-structure")
def org_structure():
    org = get_org()
    return render_template("org_structure.html", org=org)


@app.route("/fi")
def fi_module():
    org  = get_org()
    spro = get_spro()
    return render_template("fi.html", fi=org["fi"], steps=spro["fi"])


@app.route("/mm")
def mm_module():
    org  = get_org()
    spro = get_spro()
    return render_template("mm.html", mm=org["mm"], steps=spro["mm"])


@app.route("/sd")
def sd_module():
    org  = get_org()
    spro = get_spro()
    return render_template("sd.html", sd=org["sd"], steps=spro["sd"])


@app.route("/spro")
def spro_tracker():
    spro = get_spro()
    all_steps = (
        [{"module": "FI", **s} for s in spro["fi"]] +
        [{"module": "MM", **s} for s in spro["mm"]] +
        [{"module": "SD", **s} for s in spro["sd"]]
    )
    return render_template("spro.html", steps=all_steps,
                           fi_count=len(spro["fi"]),
                           mm_count=len(spro["mm"]),
                           sd_count=len(spro["sd"]))


@app.route("/analytics")
def analytics():
    kpi = get_kpi()
    return render_template("analytics.html", kpi=kpi)


@app.route("/master-data")
def master_data():
    org = get_org()
    kpi = get_kpi()
    return render_template("master_data.html", org=org, kpi=kpi)


# ── API endpoints (JSON) ──────────────────────────────────────────────────────

@app.route("/api/org")
def api_org():
    return jsonify(get_org())


@app.route("/api/kpi")
def api_kpi():
    return jsonify(get_kpi())


@app.route("/api/spro")
def api_spro():
    return jsonify(get_spro())


@app.route("/api/revenue-chart")
def api_revenue_chart():
    kpi = get_kpi()
    return jsonify(kpi["revenue_monthly"])


@app.route("/api/spend-chart")
def api_spend_chart():
    kpi = get_kpi()
    return jsonify(kpi["spend_by_category"])


# ── Run ───────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
