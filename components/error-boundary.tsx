"use client"

import { Component, type ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: { componentStack: string }) {
    console.error("Error caught:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Card className="bg-card border-border/50 p-8 m-4">
          <div className="flex items-center gap-4">
            <AlertCircle className="w-8 h-8 text-destructive" />
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2">Algo deu errado</h2>
              <p className="text-muted-foreground text-sm mb-4">{this.state.error?.message}</p>
              <Button
                onClick={() => this.setState({ hasError: false, error: null })}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Tentar novamente
              </Button>
            </div>
          </div>
        </Card>
      )
    }

    return this.props.children
  }
}
