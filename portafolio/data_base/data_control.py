import sqlite3

DB_NAME = "proyectos.db"

def init_db():
    """Crea la base de datos y la tabla si no existen."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS Projects (
        ProjectName TEXT PRIMARY KEY,
        Picture TEXT,
        Employer TEXT,
        Description TEXT,
        RepoUrl TEXT,
        LiveUrl TEXT
    )
    """)
    conn.commit()
    conn.close()


def add_projects(projects):
    """Agrega proyectos nuevos sin duplicar."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.executemany("""
        INSERT OR IGNORE INTO Projects (ProjectName, Picture, Employer, Description, RepoUrl, LiveUrl)
        VALUES (?, ?, ?, ?, ?, ?)
    """, projects)
    conn.commit()
    conn.close()
    print("✅ Proyectos agregados correctamente.")


def edit_projects(projects):
    """Edita proyectos existentes en la base de datos."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    for project in projects:
        project_name, picture, employer, description, repo_url, live_url = project
        cursor.execute("SELECT * FROM Projects WHERE ProjectName = ?", (project_name,))
        result = cursor.fetchone()
        if result:
            cursor.execute("""
                UPDATE Projects
                SET Picture = ?, Employer = ?, Description = ?, RepoUrl = ?, LiveUrl = ?
                WHERE ProjectName = ?
            """, (picture, employer, description, repo_url, live_url, project_name))
            print(f"✏️ Proyecto '{project_name}' actualizado correctamente.")
        else:
            print(f"⚠️ Proyecto '{project_name}' NO existe en la base de datos.")
    conn.commit()
    conn.close()


def delete_projects(projects):
    """Elimina proyectos de la base de datos."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    for project in projects:
        project_name = project[0]
        cursor.execute("SELECT * FROM Projects WHERE ProjectName = ?", (project_name,))
        result = cursor.fetchone()
        if result:
            cursor.execute("DELETE FROM Projects WHERE ProjectName = ?", (project_name,))
            print(f"🗑️ Proyecto '{project_name}' eliminado correctamente.")
        else:
            print(f"⚠️ Proyecto '{project_name}' NO existe en la base de datos, no se puede borrar.")
    conn.commit()
    conn.close()


# ================================
# Ejemplo de uso
# ================================
if __name__ == "__main__":
    projects = [
        ("Mi Portafolio", None, "Zeves Waterlock", "Un portafolio personal", "https://github.com/zeves/portafolio", "https://zeves.dev"),
        ("App de Tareas", None, "Cliente X", "Aplicación para gestionar tareas", "https://github.com/zeves/tareas", "https://tareas.dev"),
    ]

    #init_db()             # Inicializa la base de datos
    add_projects(projects) # Agrega proyectos
    #edit_projects(projects) # Edita proyectos
    #delete_projects(projects) # Elimina proyectos