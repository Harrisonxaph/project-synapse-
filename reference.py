"""Run with Python 3.12. The browser uses a separate JavaScript adapter."""
def search(documents, query):
    if not isinstance(query, str) or not query:
        raise ValueError("Enter at least one character")
    for document in documents:
        if query in document:
            print(document)


if __name__ == "__main__":
    search(["Indie enjoys playing outside", "The Moon orbits Earth",
            "Indie likes tennis balls"], "Indie")
