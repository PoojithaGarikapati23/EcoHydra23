from dotenv import load_dotenv
import os

# load env and set a sensible default for quick local dev
load_dotenv()
if not os.getenv('DATABASE_URL'):
    os.environ['DATABASE_URL'] = 'sqlite:///backend/dev.db'

from app import create_app, db

app = create_app()

if __name__ == '__main__':
    # create tables if they don't exist (quick dev setup)
    with app.app_context():
        db.create_all()

    port = int(os.getenv('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=(os.getenv('FLASK_ENV') == 'development'))
