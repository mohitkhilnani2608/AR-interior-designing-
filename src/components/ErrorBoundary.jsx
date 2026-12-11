import { Component } from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="wrap" style={{ paddingBlock: 120 }}>
          <div className="empty-state">
            <h2 className="t-h2">Something went wrong in this view</h2>
            <p className="t-muted" style={{ maxWidth: 480 }}>
              {this.state.errorMessage}
            </p>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              >
                Reload View
              </button>
              <Link to="/" className="btn btn--secondary">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
