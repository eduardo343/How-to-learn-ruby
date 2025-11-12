require 'sinatra'

# Configure Sinatra to serve static files
set :public_folder, 'public'

# Home route
get '/' do
  erb :home
end

# About route example
get '/about' do
  erb :about
end


get '/docs' do
  erb :'docs/index'
end

get '/docs/getting-started' do
  erb :'docs/getting-started'
end

get '/docs/basics' do
  erb :'docs/basics'
end