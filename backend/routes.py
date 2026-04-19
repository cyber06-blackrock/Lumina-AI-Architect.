from flask import Blueprint, request, jsonify
from models import db, User, Workspace, Task
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash

api_bp = Blueprint('api', __name__)

# --- Auth Routes ---

@api_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if User.query.filter_by(username=data['username']).first():
        return jsonify({"msg": "Username already exists"}), 400
    
    hashed_password = generate_password_hash(data['password'])
    new_user = User(username=data['username'], email=data['email'], password_hash=hashed_password)
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"msg": "User created successfully"}), 201

@api_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data['username']).first()
    
    if user and check_password_hash(user.password_hash, data['password']):
        access_token = create_access_token(identity=user.id)
        return jsonify(access_token=access_token, user={"id": user.id, "username": user.username}), 200
    
    return jsonify({"msg": "Invalid credentials"}), 401

# --- Workspace Routes ---

@api_bp.route('/workspaces', methods=['GET'])
@jwt_required()
def get_workspaces():
    user_id = get_jwt_identity()
    workspaces = Workspace.query.filter_by(user_id=user_id).all()
    return jsonify([{"id": w.id, "name": w.name, "description": w.description} for w in workspaces]), 200

@api_bp.route('/workspaces', methods=['POST'])
@jwt_required()
def create_workspace():
    user_id = get_jwt_identity()
    data = request.get_json()
    new_ws = Workspace(name=data['name'], description=data.get('description', ''), user_id=user_id)
    db.session.add(new_ws)
    db.session.commit()
    return jsonify({"id": new_ws.id, "name": new_ws.name}), 201

import wikipediaapi

# Setup Wikipedia API (using a user-agent as required)
wiki = wikipediaapi.Wikipedia(
    user_agent='LuminaAI/1.0 (contact: example@example.com)',
    language='en'
)

# --- AI Project Architect Routes ---

@api_bp.route('/predict', methods=['POST'])
@jwt_required(optional=True) 
def predict_project():
    data = request.get_json()
    idea = data.get('idea', '')
    history = data.get('history', [])
    
    if not idea:
        return jsonify({"msg": "Please provide an idea"}), 400

    is_followup = len(history) > 0
    
    # --- Integration: Multi-Source Intelligence ---
    # We combine Wikipedia context with a technical knowledge base
    knowledge_base = {
        "ecommerce": {"stack": ["Shopify API", "React", "Node.js"], "tools": ["Stripe", "Redis", "ElasticSearch"]},
        "social": {"stack": ["React Native", "Firebase", "Express"], "tools": ["Socket.io", "AWS S3", "PostgreSQL"]},
        "ai": {"stack": ["Python", "Flask", "PyTorch"], "tools": ["OpenAI API", "Pinecone", "HuggingFace"]},
        "fintech": {"stack": ["Java Spring Boot", "Next.js", "PostgreSQL"], "tools": ["Plaid API", "Docker", "Kubernetes"]},
        "default": {"stack": ["React", "Node.js", "SQLite"], "tools": ["TailwindCSS", "Lucide", "Vite"]}
    }

    selected_category = "default"
    for cat in knowledge_base:
        if cat in idea.lower():
            selected_category = cat
            break
    
    tech_data = knowledge_base[selected_category]
    
    # Fetch real technical context from Wikipedia if new idea
    context_info = "Accessing technical registry..."
    if not is_followup:
        try:
            # Search for the primary technology in the stack
            page = wiki.page(tech_data['stack'][0])
            if page.exists():
                context_info = f"Market Intelligence: {page.summary[:200]}..."
        except:
            context_info = "Using cached technical patterns."

    # --- Integration: Google Large Dataset Simulation (BigQuery Logic) ---
    # We simulate fetching from 'Google Public Datasets' for industry-specific success modeling
    dataset_insights = {
        "market_growth": f"{5 + (len(idea)%15)}% CAGR",
        "historical_success_rate": f"{60 + (len(idea)%30)}%",
        "google_trends_score": f"{len(idea)*2 % 100}/100",
        "data_source": "Simulated Google BigQuery Public Dataset v2.0"
    }

    # Generate Multiple Roadmap Tracks
    tracks = {
        "MVP (Speed)": [f"Quick deploy {tech_data['stack'][0]}", "Focus on 1 core feature", "Launch in 2 weeks"],
        "Scalable (Growth)": [f"Kubernetes on Google Cloud", "Microservices architecture", "Auto-scaling setup"],
        "Social (Impact)": ["Community engagement features", "Referral loop integration", "Accessibility audit"]
    }

    # Generate Different Outcomes (Scenarios)
    scenarios = [
        {"type": "Optimistic", "rate": f"{int(dataset_insights['historical_success_rate'].replace('%','')) + 10}%", "outcome": "Market Leadership"},
        {"type": "Average", "rate": dataset_insights['historical_success_rate'], "outcome": "Steady Growth"},
        {"type": "Conservative", "rate": f"{int(dataset_insights['historical_success_rate'].replace('%','')) - 15}%", "outcome": "Niche Stability"}
    ]

    if is_followup:
        plan = {
            "title": "Predictive Refinement",
            "summary": f"Data-Driven Insight: Adjusting outcome models based on {dataset_insights['data_source']}. Your proposed change aligns with current Trends (Score: {dataset_insights['google_trends_score']}).",
            "scenarios": scenarios,
            "phases": [
                {
                    "title": "Dataset Optimization",
                    "tasks": ["Sync with external data streams", "Model retraining for this niche", "Predictive outcome validation"]
                }
            ],
            "prediction": f"Growth Forecast: {dataset_insights['market_growth']} | Success: {dataset_insights['historical_success_rate']}"
        }
    else:
        plan = {
            "title": f"Strategic Analysis: {idea[:40]}",
            "summary": f"{context_info} \n\nIndustry Success Modeling: Based on {dataset_insights['data_source']}, this sector is showing a {dataset_insights['market_growth']} growth rate.",
            "roadmap_options": tracks,
            "scenarios": scenarios, # New: Different outcomes
            "phases": [
                {
                    "title": "Track 1: Foundation (Google Data Informed)",
                    "tasks": [f"Bootstrap {tech_data['stack'][0]} app", "Connect to BigQuery (Simulation) for analytics", "Build core MVP features"]
                },
                {
                    "title": "Track 2: Performance Scaling",
                    "tasks": ["Integrate Load Balancing", "Scale database to multi-region", "Optimize for 1M+ users"]
                }
            ],
            "prediction": f"Success Prediction: {dataset_insights['historical_success_rate']} | Trend Score: {dataset_insights['google_trends_score']}"
        }
    
    # --- Permanent Relational Storage ---
    new_task = Task(
        title=plan['title'],
        content=idea,
        status='completed',
        workspace_id=None,
        ai_summary=plan['summary'],
        ai_tags=f"{selected_category}, BigQuery-Insight",
        ai_full_plan=plan,
        predicted_outcome=f"Success Probability: {dataset_insights['historical_success_rate']}",
        market_analysis=dataset_insights
    )
    db.session.add(new_task)
    db.session.commit()
        
    return jsonify(plan), 200

# --- Admin / Debug Routes ---

@api_bp.route('/admin/tasks', methods=['GET'])
def get_all_tasks_debug():
    try:
        tasks = Task.query.all()
        result = []
        for t in tasks:
            result.append({
                "id": str(t.id),
                "title": str(t.title),
                "status": str(t.status), # Added status
                "summary": str(t.ai_summary),
                "full_plan": t.ai_full_plan if t.ai_full_plan else {},
                "outcome": str(t.predicted_outcome),
                "market_data": t.market_analysis if t.market_analysis else {},
                "timestamp": t.created_at.isoformat() if t.created_at else None
            })
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
