"""
Initialize or reset the database
"""
from app import app, db
from models_db.user import User
from models_db.prediction import Prediction
from models_db.health_profile import HealthProfile

def init_database():
    """Create all tables"""
    with app.app_context():
        # Create all tables
        db.create_all()
        print("Database tables created successfully!")
        
        # Optional: Create a test admin user
        admin = User.query.filter_by(email='admin@heartpredict.com').first()
        if not admin:
            admin = User(
                name='Admin User',
                email='admin@heartpredict.com',
                role='admin'
            )
            admin.set_password('admin123')
            db.session.add(admin)
            db.session.commit()  # Commit user first to get the ID
            
            # Create health profile for admin
            profile = HealthProfile(user_id=admin.id)
            db.session.add(profile)
            db.session.commit()
            print("Admin user created: admin@heartpredict.com / admin123")

if __name__ == '__main__':
    init_database()

